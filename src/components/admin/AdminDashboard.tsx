"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { seedContent } from "@/content/seed";
import { normalizePortfolioContent } from "@/content/normalize";
import { getFirebaseClient, isFirebaseConfigured } from "@/lib/firebase/client";
import type { Experience, PortfolioContent, Project } from "@/types/portfolio";

type Tab = "profile" | "work" | "experience" | "music";

const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? "saimakinankarali@gmail.com";

export function AdminDashboard() {
  const configured = isFirebaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(configured);
  const [content, setContent] = useState<PortfolioContent>(seedContent);
  const [tab, setTab] = useState<Tab>("profile");
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!configured) return;

    const { auth } = getFirebaseClient();
    return onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser?.email?.toLowerCase() !== adminEmail.toLowerCase()) {
        if (currentUser) await signOut(auth);
        setUser(null);
        setCheckingAuth(false);
        return;
      }

      setUser(currentUser);
      if (currentUser) {
        const snapshot = await getDoc(doc(getHolder().db, "portfolio", "main"));
        if (snapshot.exists()) {
          setContent(normalizePortfolioContent(snapshot.data() as Partial<PortfolioContent>));
        }
      }
      setCheckingAuth(false);
    });
  }, [configured]);

  function getHolder() {
    return getFirebaseClient();
  }

  async function login() {
    setStatus("");
    try {
      await signInWithPopup(getHolder().auth, new GoogleAuthProvider());
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not sign in.");
    }
  }

  async function publish() {
    setSaving(true);
    setStatus("Publishing…");
    try {
      await setDoc(doc(getHolder().db, "portfolio", "main"), {
        ...content,
        version: content.version + 1,
        updatedAt: serverTimestamp(),
      });
      setContent((current) => ({ ...current, version: current.version + 1 }));
      setStatus("Published. The public site refreshes within about a minute.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not publish changes.");
    } finally {
      setSaving(false);
    }
  }

  async function uploadPortrait(file: File) {
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
      setStatus("Choose an image smaller than 5 MB.");
      return;
    }

    setStatus("Uploading portrait…");
    try {
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
      const target = ref(getHolder().storage, `portfolio/portrait.${extension}`);
      await uploadBytes(target, file, { contentType: file.type });
      const portraitUrl = await getDownloadURL(target);
      setContent((current) => ({ ...current, portraitUrl }));
      setStatus("Portrait uploaded. Publish to make it part of the content record.");
    } catch {
      setStatus("Could not upload the portrait.");
    }
  }

  if (!configured) {
    return (
      <AdminState title="Firebase setup required">
        <p>Add the Firebase environment variables from <code>.env.example</code> before signing in.</p>
        <Link href="/">← Return to portfolio</Link>
      </AdminState>
    );
  }

  if (checkingAuth) {
    return <AdminState title="Checking session…"><p>Please wait.</p></AdminState>;
  }

  if (!user) {
    return (
      <AdminState title="Private control room">
        <p>Only the configured portfolio owner can access this screen.</p>
        <button className="admin-primary" type="button" onClick={login}>Continue with Google</button>
        {status ? <p className="admin-status" role="status">{status}</p> : null}
        <Link href="/">← Return to portfolio</Link>
      </AdminState>
    );
  }

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <div>
          <p className="eyebrow">ankarali.dev</p>
          <h1>Control room</h1>
        </div>
        <div className="admin-actions">
          <Link href="/" target="_blank">Preview ↗</Link>
          <button type="button" onClick={() => signOut(getHolder().auth)}>Sign out</button>
          <button className="admin-primary" type="button" onClick={publish} disabled={saving}>
            {saving ? "Publishing…" : "Publish changes"}
          </button>
        </div>
      </header>

      <div className="admin-layout">
        <nav className="admin-tabs" aria-label="Content sections">
          {(["profile", "work", "experience", "music"] as Tab[]).map((item) => (
            <button key={item} className={tab === item ? "active" : ""} type="button" onClick={() => setTab(item)}>
              {item}
            </button>
          ))}
        </nav>

        <section className="admin-editor">
          {tab === "profile" ? <ProfileEditor content={content} setContent={setContent} uploadPortrait={uploadPortrait} /> : null}
          {tab === "work" ? <ProjectEditor content={content} setContent={setContent} /> : null}
          {tab === "experience" ? <ExperienceEditor content={content} setContent={setContent} /> : null}
          {tab === "music" ? <MusicEditor content={content} setContent={setContent} /> : null}
        </section>
      </div>
      {status ? <p className="admin-toast" role="status">{status}</p> : null}
    </main>
  );
}

function AdminState({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="admin-state">
      <div className="window-titlebar"><span>SECURE_LOGIN.EXE</span></div>
      <div className="admin-state-body"><h1>{title}</h1>{children}</div>
    </main>
  );
}

type EditorProps = {
  content: PortfolioContent;
  setContent: React.Dispatch<React.SetStateAction<PortfolioContent>>;
};

function ProfileEditor({ content, setContent, uploadPortrait }: EditorProps & { uploadPortrait: (file: File) => void }) {
  const set = (key: keyof PortfolioContent, value: string | string[]) =>
    setContent((current) => ({ ...current, [key]: value }));
  const socialValue = (label: string) => content.socials.find((item) => item.label === label)?.href ?? "";
  const setSocial = (label: string, href: string) => setContent((current) => ({
    ...current,
    socials: current.socials.some((item) => item.label === label)
      ? current.socials.map((item) => item.label === label ? { ...item, href } : item)
      : [...current.socials, { label, href }],
  }));

  return (
    <div className="admin-panel">
      <EditorTitle title="Profile and voice" description="The concise version of who you are and why your work matters." />
      <div className="admin-grid">
        <Field label="Name" value={content.name} onChange={(value) => set("name", value)} />
        <Field label="Role" value={content.role} onChange={(value) => set("role", value)} />
        <Field label="Location" value={content.location} onChange={(value) => set("location", value)} />
        <Field label="Availability" value={content.availability} onChange={(value) => set("availability", value)} />
      </div>
      <Field label="Hero title" value={content.heroTitle} onChange={(value) => set("heroTitle", value)} />
      <Field label="Hero introduction" value={content.heroIntro} multiline onChange={(value) => set("heroIntro", value)} />
      <Field label="About title" value={content.aboutTitle} onChange={(value) => set("aboutTitle", value)} />
      <Field label="About paragraphs (separate with a blank line)" value={content.about.join("\n\n")} multiline onChange={(value) => set("about", splitParagraphs(value))} />
      <Field label="Contact email" type="email" value={content.email} onChange={(value) => set("email", value)} />
      <div className="admin-grid">
        <Field label="GitHub URL" type="url" value={socialValue("GitHub")} onChange={(value) => setSocial("GitHub", value)} />
        <Field label="LinkedIn URL" type="url" value={socialValue("LinkedIn")} onChange={(value) => setSocial("LinkedIn", value)} />
        <Field label="Medium URL" type="url" value={socialValue("Medium")} onChange={(value) => setSocial("Medium", value)} />
      </div>
      <label className="admin-field">
        <span>Optional portrait</span>
        <input type="file" accept="image/*" onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) uploadPortrait(file);
        }} />
        {content.portraitUrl ? <small>Portrait is uploaded and ready.</small> : <small>No portrait selected. The design works without one.</small>}
      </label>
    </div>
  );
}

function ProjectEditor({ content, setContent }: EditorProps) {
  const update = (index: number, key: keyof Project, value: Project[keyof Project]) => {
    setContent((current) => ({
      ...current,
      projects: current.projects.map((project, projectIndex) => projectIndex === index ? { ...project, [key]: value } : project),
    }));
  };

  const add = () => setContent((current) => ({
    ...current,
    projects: [...current.projects, {
      id: crypto.randomUUID(), slug: `new-project-${current.projects.length + 1}`, order: current.projects.length + 1,
      eyebrow: "Project", title: "Untitled project", summary: "", description: [], contributions: [], impact: [], technologies: [], accent: "blue",
    }],
  }));

  return (
    <div className="admin-panel">
      <EditorTitle title="Selected work" description="Keep this list focused. Three excellent stories are stronger than ten links." />
      {content.projects.map((project, index) => (
        <div className="admin-record" key={project.id}>
          <div className="admin-record-title"><strong>{String(index + 1).padStart(2, "0")} · {project.title}</strong><button type="button" onClick={() => setContent((current) => ({ ...current, projects: current.projects.filter((item) => item.id !== project.id) }))}>Remove</button></div>
          <div className="admin-grid">
            <Field label="Title" value={project.title} onChange={(value) => update(index, "title", value)} />
            <Field label="Slug" value={project.slug} onChange={(value) => update(index, "slug", slugify(value))} />
            <Field label="Eyebrow" value={project.eyebrow} onChange={(value) => update(index, "eyebrow", value)} />
            <label className="admin-field"><span>Accent</span><select value={project.accent} onChange={(event) => update(index, "accent", event.target.value as Project["accent"])}><option value="green">Green</option><option value="amber">Amber</option><option value="blue">Blue</option><option value="violet">Violet</option></select></label>
          </div>
          <Field label="Summary" value={project.summary} multiline onChange={(value) => update(index, "summary", value)} />
          <Field label="Case-study paragraphs (blank line between paragraphs)" value={project.description.join("\n\n")} multiline onChange={(value) => update(index, "description", splitParagraphs(value))} />
          <Field label="What I worked on (one item per line)" value={project.contributions.join("\n")} multiline onChange={(value) => update(index, "contributions", splitLines(value))} />
          <Field label="Impact (one item per line)" value={project.impact.join("\n")} multiline onChange={(value) => update(index, "impact", splitLines(value))} />
          <Field label="Technologies (comma separated)" value={project.technologies.join(", ")} onChange={(value) => update(index, "technologies", splitCommas(value))} />
          <div className="admin-grid"><Field label="External URL" value={project.href ?? ""} onChange={(value) => update(index, "href", value)} /><Field label="Link label" value={project.hrefLabel ?? ""} onChange={(value) => update(index, "hrefLabel", value)} /></div>
        </div>
      ))}
      <button className="admin-add" type="button" onClick={add}>+ Add project</button>
    </div>
  );
}

function ExperienceEditor({ content, setContent }: EditorProps) {
  const update = (index: number, key: keyof Experience, value: Experience[keyof Experience]) => setContent((current) => ({
    ...current,
    experience: current.experience.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item),
  }));

  const add = () => setContent((current) => ({
    ...current,
    experience: [...current.experience, { id: crypto.randomUUID(), order: current.experience.length + 1, company: "New company", role: "Role", period: "", summary: "", highlights: [], technologies: [] }],
  }));

  return (
    <div className="admin-panel">
      <EditorTitle title="Experience" description="Career chapters shown in the experience playlist." />
      {content.experience.map((item, index) => (
        <div className="admin-record" key={item.id}>
          <div className="admin-record-title"><strong>{String(index + 1).padStart(2, "0")} · {item.company}</strong><button type="button" onClick={() => setContent((current) => ({ ...current, experience: current.experience.filter((record) => record.id !== item.id) }))}>Remove</button></div>
          <div className="admin-grid">
            <Field label="Company" value={item.company} onChange={(value) => update(index, "company", value)} />
            <Field label="Role" value={item.role} onChange={(value) => update(index, "role", value)} />
            <Field label="Period" value={item.period} onChange={(value) => update(index, "period", value)} />
          </div>
          <Field label="Summary" value={item.summary} multiline onChange={(value) => update(index, "summary", value)} />
          <Field label="Highlights (one item per line)" value={item.highlights.join("\n")} multiline onChange={(value) => update(index, "highlights", splitLines(value))} />
          <Field label="Technologies (comma separated)" value={item.technologies.join(", ")} onChange={(value) => update(index, "technologies", splitCommas(value))} />
        </div>
      ))}
      <button className="admin-add" type="button" onClick={add}>+ Add experience</button>
    </div>
  );
}

function MusicEditor({ content, setContent }: EditorProps) {
  return (
    <div className="admin-panel">
      <EditorTitle title="My mixtape" description="Paste a public Spotify playlist, album or track URL. Audio loads only after the visitor asks for it." />
      <Field label="Player title" value={content.spotifyTitle} onChange={(spotifyTitle) => setContent((current) => ({ ...current, spotifyTitle }))} />
      <Field label="Spotify URL" type="url" placeholder="https://open.spotify.com/playlist/…" value={content.spotifyUrl} onChange={(spotifyUrl) => setContent((current) => ({ ...current, spotifyUrl }))} />
      <p className="admin-note">Do not upload copyrighted MP3 files to Firebase Storage. Spotify remains responsible for playback and licensing.</p>
    </div>
  );
}

function EditorTitle({ title, description }: { title: string; description: string }) {
  return <header className="admin-editor-title"><h2>{title}</h2><p>{description}</p></header>;
}

function Field({ label, value, onChange, multiline = false, type = "text", placeholder }: { label: string; value: string; onChange: (value: string) => void; multiline?: boolean; type?: string; placeholder?: string }) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {multiline ? <textarea rows={4} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} /> : <input type={type} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />}
    </label>
  );
}

const splitLines = (value: string) => value.split("\n").map((item) => item.trim()).filter(Boolean);
const splitParagraphs = (value: string) => value.split(/\n\s*\n/).map((item) => item.trim()).filter(Boolean);
const splitCommas = (value: string) => value.split(",").map((item) => item.trim()).filter(Boolean);
const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
