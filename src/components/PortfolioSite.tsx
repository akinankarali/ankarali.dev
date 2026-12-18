"use client";

import {
  Cover,
  Contact,
  SelectedWork,
  Showcase,
  Story,
  KineticTitle,
} from "./Creative";
import Link from "next/link";
import { BrandLink } from "./BrandLink";
import Image from "next/image";
import { flushSync } from "react-dom";
import { useEffect, useState, useRef } from "react";
import type { PortfolioContent } from "@/types/portfolio";

type PortfolioSiteProps = {
  content: PortfolioContent;
  brandSvg: string;
  initialRecruiterMode: boolean;
};

const faqs = [
  ["Do you need visa sponsorship?", "No. I come with my own work permit."],
  [
    "Do you use AI?",
    "Yes. We’re currently negotiating who gets to keep the job.",
  ],
  [
    "What’s your favourite framework?",
    "Whichever one your team doesn’t want to migrate away from next month.",
  ],
  [
    "Why do you have so many side projects?",
    "Apparently, having an idea and leaving it alone is not one of my skills.",
  ],
  [
    "Why did you move to Amsterdam?",
    "I fell in love with a person, not a tax system.",
  ],
  [
    "Are you a frontend or a full-stack engineer?",
    "Frontend by profession. Curious about everything else.",
  ],
  [
    "Why is this website like this?",
    "Because the internet has enough identical portfolio websites.",
  ],
  [
    "Are you available for an interview?",
    "Absolutely. Coffee is optional but highly encouraged.",
  ],
  ["Is this website overengineered?", "Finally, someone noticed."],
];

const cv = "/Saim_Akin_Ankarali_CV.pdf";
const cases: Record<string, string> = {
  ing: "ing-affluent",
  kariyer: "kariyer-performance",
};

export function PortfolioSite({
  content: c,
  brandSvg,
  initialRecruiterMode,
}: PortfolioSiteProps) {
  const desired = useRef(initialRecruiterMode);
  const transition = useRef<ViewTransition | null>(null);
  const [resume, setResume] = useState(initialRecruiterMode);
  useEffect(() => {
    function restore() {
      const mode =
        new URL(location.href).searchParams.get("mode") ??
        window.history.state?.portfolioMode;
      transition.current?.skipTransition();
      desired.current = mode ? mode === "recruiter" : initialRecruiterMode;
      setResume(desired.current);
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [initialRecruiterMode]);

  useEffect(() => {
    document.cookie =
      "portfolio-mode=" +
      (resume ? "recruiter" : "creative") +
      "; Path=/; Max-Age=2592000; SameSite=Lax";
  }, [resume]);

  function navigateWithinPage(event: React.MouseEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = (event.target as Element).closest<HTMLAnchorElement>(
      'a[href^="#"]',
    );
    if (!link || link.hasAttribute("download") || link.target) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();

    const url = new URL(location.href);
    if (url.hash || url.searchParams.has("mode")) {
      url.hash = "";
      url.searchParams.delete("mode");
      window.history.replaceState(
        { portfolioMode: resume ? "recruiter" : "creative" },
        "",
        url,
      );
    }

    if (target.id === "top") {
      window.scrollTo({ top: 0 });
      return;
    }
    // Match native fragment navigation: move the keyboard starting point too.
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }

  function switchMode(e: React.MouseEvent<HTMLAnchorElement>) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    transition.current?.skipTransition();
    const next = !desired.current;
    desired.current = next;
    const url = next ? "/?mode=recruiter" : "/?mode=creative";
    async function update() {
      if (desired.current !== next || resume === next) return;
      history.pushState(null, "", url);
      flushSync(() => setResume(next));
      window.scrollTo({ top: 0, behavior: "instant" });
      const image = document.querySelector<HTMLImageElement>(
        ".portrait img, .sheet aside img",
      );
      if (image && !image.complete)
        await Promise.race([
          image.decode().catch(() => {}),
          new Promise((resolve) => setTimeout(resolve, 150)),
        ]);
    }
    if (
      document.startViewTransition &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const running = document.startViewTransition(update);
      transition.current = running;
      // Superseding a transition rejects ready even when the update succeeds.
      running.ready.catch((error) => {
        if (error.name !== "AbortError") console.error(error);
      });
      running.finished.then(() => {
        if (transition.current !== running) return;
        transition.current = null;
        window.dispatchEvent(new Event("portfolio-ready"));
      });
    } else update();
  }
  const jobs = [...c.experience].sort((a, b) => a.order - b.order);
  const projects = c.projects
    .filter((p) => !Object.values(cases).includes(p.id))
    .sort((a, b) => a.order - b.order);
  const photo = c.portraitUrl || "/saim.jpg";
  const identity = (
    <>
      <h1>{c.name}</h1>
      <p className="role">{c.role}</p>
    </>
  );
  const status = (
    <p className="status">
      {c.availability} <span> / </span> {c.location}
    </p>
  );
  const links = (
    <div className="links">
      <a href={"mailto:" + c.email}>{c.email} ↗</a>
      {c.socials
        .filter((s) => s.href)
        .map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
            {s.label} ↗
          </a>
        ))}
    </div>
  );
  const permit =
    "Eligible to work in the Netherlands without employer sponsorship.";
  const work = resume && (
    <section id="experience">
      <h2>Employment history</h2>
      {jobs.map((j) => {
        const detail = c.projects.find((p) => p.id === cases[j.id]);
        const notes = (
          <>
            <ul>
              {j.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            {detail && <a href={"/work/" + detail.slug}>Read case study ↗</a>}
          </>
        );
        return (
          <article className="job" key={j.id}>
            <div>
              <small>{j.period}</small>
              <h3>{j.company}</h3>
              {j.role}
            </div>
            <div>
              <p>{j.summary}</p>
              {notes}
              <small>
                {Array.from(
                  new Set([...j.technologies, ...(detail?.technologies ?? [])]),
                ).join(" · ")}
              </small>
            </div>
          </article>
        );
      })}
    </section>
  );
  const products = resume && (
    <section id="projects">
      <h2>Independent projects</h2>
      {projects.map((p, i) => (
        <article key={p.id} className="product">
          <div>
            <small>{p.eyebrow}</small>
            <h3 style={{ viewTransitionName: "product-" + i }}>
              {p.title.split(": from an idea")[0]}
            </h3>
            <p>{p.summary}</p>

            <small>{p.technologies.join(" · ")}</small>
            <div className="links">
              <Link href={"/work/" + p.slug}>Project notes ↗</Link>
              {p.href && (
                <a href={p.href} target="_blank" rel="noreferrer">
                  {p.hrefLabel || "Visit"} ↗
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
  return (
    <div
      className={resume ? "folio resume" : "folio creative"}
      id="top"
      onClick={navigateWithinPage}
    >
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="mast">
        <div>
          <BrandLink svg={brandSvg} creative={!resume} />
          <Sections resume={resume} />
          <a
            className="switch"
            href={resume ? "/?mode=creative" : "/?mode=recruiter"}
            onClick={switchMode}
          >
            <i aria-hidden="true" />
            <span className="switch-label">
              <span className={resume ? undefined : "inactive"}>
                Creative Mode
              </span>
              <span className={resume ? "inactive" : undefined}>
                Recruiter Mode
              </span>
            </span>
          </a>
        </div>
      </header>
      {resume ? (
        <main id="main" className="sheet">
          <aside>
            <Image
              src={photo}
              alt={c.name}
              loading="eager"
              width={100}
              height={100}
            />
            {identity}
            {status}
            <p>{permit}</p>
            <a className="primary" href={cv} download>
              Download CV ↓
            </a>{" "}
            <button onClick={() => window.print()}>Print</button>
            <section id="contact">
              <h2>Contact</h2>
              {links}
            </section>
            <section id="skills">
              <h2>Technical skills</h2>
              <dl>
                {[
                  [
                    "Frontend",
                    "TypeScript, React, Vue.js, Nuxt.js, Web Components, Lit, SSR",
                  ],
                  [
                    "Quality & performance",
                    "Storybook, WCAG, Open Web Components, Sinon, Lighthouse, Core Web Vitals",
                  ],
                  ["Delivery", "Azure DevOps, CI/CD, GitHub Copilot"],
                  [
                    "Independent products",
                    "Flutter, Dart, React Native, Expo, Node.js, PostgreSQL, Supabase",
                  ],
                ].map(([label, skills]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{skills}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section id="education">
              <h2>Education</h2>B.Sc. Computer Engineering
              <br />
              Kadir Has University, 2021
            </section>
          </aside>
          <div>
            <p>{c.heroIntro}</p>
            {work}
            {products}
          </div>
        </main>
      ) : (
        <main id="main">
          <Cover content={c} cv={cv} permit={permit} />
          <SelectedWork jobs={jobs} projects={c.projects} cases={cases} />
          <Showcase projects={projects} />
          <Story content={c} />
          <section id="faq">
            <KineticTitle />
            <Questions />
          </section>
          <Contact content={c} cv={cv} />
        </main>
      )}
    </div>
  );
}

function Questions() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div>
      {faqs.map(([question, answer], i) => (
        <div className="question" key={question}>
          <h3>
            <button
              aria-controls={"answer-" + i}
              aria-expanded={active === i}
              onClick={() => setActive((current) => (current === i ? null : i))}
            >
              {question}
            </button>
          </h3>
          <div id={"answer-" + i} aria-hidden={active !== i} className="answer">
            <div>
              <p>{answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Sections({ resume }: { resume: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = ref.current!;
    const targets = Array.from(nav.querySelectorAll("a"), (link) => ({
      link,
      section: document.getElementById(link.hash.slice(1))!,
    }));
    let frame = 0;
    function measure() {
      frame = 0;
      const edge =
        parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop,
        ) + 2;
      const headerBottom = nav.closest(".mast")!.getBoundingClientRect().bottom;
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const items = targets.map((t) => ({
        ...t,
        bounds: t.section.getBoundingClientRect(),
      }));
      let current: (typeof items)[number] | undefined = items
        .filter(
          ({ bounds }) => bounds.top <= edge && bounds.bottom > headerBottom,
        )
        .sort((a, b) => b.bounds.top - a.bounds.top)[0];
      if (atEnd) {
        const visible = items.filter(
          ({ bounds }) =>
            bounds.bottom > headerBottom && bounds.top < window.innerHeight,
        );
        // A short final section may be visible without reaching the reading line.
        current =
          visible.find(
            ({ section, link }) =>
              section === document.activeElement || link.hash === location.hash,
          ) ??
          visible.find(
            ({ link }) => link.hash === (resume ? "#projects" : "#contact"),
          ) ??
          current;
      }
      if (window.scrollY < 2) current = undefined;
      if (
        nav.querySelector('[aria-current="location"]') ===
        (current?.link ?? null)
      )
        return;
      for (const { link } of items) {
        if (link === current?.link)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("portfolio-ready", schedule);
    window.addEventListener("hashchange", schedule);
    document.addEventListener("focusin", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("portfolio-ready", schedule);
      window.removeEventListener("hashchange", schedule);
      document.removeEventListener("focusin", schedule);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [resume]);
  return (
    <nav ref={ref} aria-label="Sections">
      {(resume
        ? ["Experience", "Projects", "Skills", "Education", "Contact"]
        : ["Experience", "Projects", "About", "FAQ", "Contact"]
      ).map((n) => (
        <a key={n} href={"#" + n.toLowerCase()}>
          {n}
        </a>
      ))}
    </nav>
  );
}
