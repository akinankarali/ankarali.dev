"use client";

import Image from "next/image";
import portrait from "../../public/images/portrait-amsterdam.jpg";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Experience, PortfolioContent, Project } from "@/types/portfolio";
import { usePortraitPull } from "./usePortraitPull";
import { PosterLink } from "./PosterLink";
import { WorkDiagram } from "./ProjectArt";

type Profile = { content: PortfolioContent };
type CoverProps = Profile & { cv: string; permit: string };

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      className="direction"
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      style={down ? { rotate: "135deg" } : undefined}
    >
      <path d="M4 20 20 4M4 4h16v16" />
    </svg>
  );
}

function CoverPhoto() {
  const [original, setOriginal] = useState(false);
  return (
    <div className="portrait">
      <Image
        draggable={false}
        src={original ? "/images/portrait-amsterdam.jpg" : portrait}
        width={portrait.width}
        height={portrait.height}
        placeholder={original ? "empty" : "blur"}
        loading="eager"
        fetchPriority="high"
        unoptimized={original}
        onError={() => setOriginal(true)}
        sizes="(max-width:700px) 118vw, (max-width:1050px) 98vw, (max-width:1650px) 74vw, 1220px"
        alt="Saim Akın Ankaralı beside a canal in Amsterdam"
      />
    </div>
  );
}

export function Cover({ content: c, cv, permit }: CoverProps) {
  const stage = usePortraitPull();
  const split = c.name.lastIndexOf(" ");
  const lines = (
    <>
      {c.name.slice(0, split)}
      <br />
      {c.name.slice(split + 1)}
      <i>.</i>
    </>
  );
  return (
    <section className="cover">
      <div className="stage" ref={stage}>
        <CoverPhoto />
        <div className="availability">
          <i />
          {c.availability}
        </div>
        <h1 aria-label={c.name}>
          <span>{lines}</span>
          <span aria-hidden="true">{lines}</span>
        </h1>
        <p className="role">{c.role}</p>
        <p className="intro-copy">{c.heroIntro}</p>
        <div className="cover-actions">
          <a className="talk" href={"mailto:" + c.email}>
            Get in touch <Arrow />
          </a>
          <a href={cv} download>
            Download CV ↓
          </a>
        </div>
      </div>
      <div className="colophon">
        <a href="#experience">
          <Arrow down /> Explore
        </a>
        <p>{permit}</p>
        <span>{c.location}</span>
      </div>
    </section>
  );
}

type WorkProps = {
  jobs: Experience[];
  projects: Project[];
  cases: Record<string, string>;
};
export function SelectedWork({ jobs, projects, cases }: WorkProps) {
  const [active, choose] = useState(0);
  return (
    <section id="experience" className="selected">
      <div className="chapter">
        <h2>Experience</h2>
        <span>Selected work</span>
      </div>
      <div className="work-layout">
        <WorkDiagram performance={jobs[active]?.id === "kariyer"} />
        <div>
          {jobs.map((j, i) => {
            const detail = projects.find((p) => p.id === cases[j.id]);
            const [company, client] = j.company.split(" · ");
            return (
              <article
                className="work-entry"
                key={j.id}
                data-active={active === i}
                onPointerEnter={() => choose(i)}
                onFocus={() => choose(i)}
                onClick={() => choose(i)}
              >
                <small>
                  {j.period} {client && " · " + client}
                </small>
                <h3>{company}</h3>
                <p>{j.summary}</p>
                <details name="jobs">
                  <summary>Responsibilities</summary>
                  <div>
                    <strong>{j.role}</strong>
                    <ul>
                      {j.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <small>{j.technologies.join(" · ")}</small>
                  </div>
                </details>
                {detail && (
                  <Link href={"/work/" + detail.slug}>
                    Case study <Arrow />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Showcase({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="showcase">
      <div className="chapter">
        <h2>
          Things I built <br />
          instead of <em>sleeping.</em>
        </h2>
        <Arrow down />
      </div>
      <div className="collection">
        {projects.map((p, i) => (
          <article className="feature" key={p.id}>
            <PosterLink project={p}>
              <Arrow />
            </PosterLink>
            <div className="story-notes">
              <div>
                <small>{p.eyebrow}</small>
                <h3 style={{ viewTransitionName: "product-" + i }}>
                  {p.title.split(": from an idea")[0]}
                </h3>
              </div>
              <div>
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
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Story({ content: c }: Profile) {
  return (
    <section id="about">
      <figure>
        <Image
          src="/images/life-in-amsterdam.jpg"
          width={1365}
          height={2048}
          sizes="(max-width:700px) 84vw, (max-width:1536px) 40vw, 610px"
          alt="Saim at a wooden doorway in Amsterdam, framed by bicycles and autumn leaves"
        />
      </figure>
      <div>
        <h2>{c.aboutTitle}</h2>
        {c.about.map((a) => (
          <p key={a}>{a}</p>
        ))}
        {c.spotifyUrl && (
          <a href={c.spotifyUrl}>
            {c.spotifyTitle} <Arrow />
          </a>
        )}
      </div>
    </section>
  );
}

export function KineticTitle() {
  const [loose, setLoose] = useState(false);
  const anchor = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const title = anchor.current;
    if (!title || !loose) return;
    const observer = new ResizeObserver(() => {
      const box = title.getBoundingClientRect();
      const letters = Array.from(title.querySelectorAll("i"));
      const centers = letters.map((letter) => [
        box.width / 2 - letter.offsetLeft - letter.offsetWidth / 2,
        box.height / 2 - letter.offsetTop - letter.offsetHeight / 2,
      ]);
      letters.forEach((letter, i) => {
        letter.style.setProperty("--cx", centers[i][0] + "px");
        letter.style.setProperty("--cy", centers[i][1] + "px");
      });
    });
    observer.observe(title);
    return () => observer.disconnect();
  }, [loose]);
  function toggle() {
    anchor.current?.style.removeProperty("--turn");
    anchor.current?.style.removeProperty("--lean");
    setLoose(!loose);
  }
  function pull(e: PointerEvent<HTMLHeadingElement>) {
    if (!loose) return;
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - bounds.left) / bounds.width - 0.5;
    const y = (e.clientY - bounds.top) / bounds.height - 0.5;
    e.currentTarget.style.setProperty("--turn", x * 300 + "deg");
    e.currentTarget.style.setProperty("--lean", y * 50 + "deg");
  }
  const words = ["Frequently", "Unasked", "Questions"];
  let count = 0;
  return (
    <div className="discovery" data-loose={loose}>
      <h2 ref={anchor} aria-label={words.join(" ")} onPointerMove={pull}>
        {words.map((word) => (
          <span key={word} aria-hidden="true">
            {Array.from(word).map((letter) => {
              const i = count++;
              return (
                <i key={i} style={{ "--slot": i } as React.CSSProperties}>
                  {letter}
                </i>
              );
            })}
          </span>
        ))}
      </h2>
      <button onClick={toggle} aria-pressed={loose}>
        {loose ? "Fix everything" : "Do not press"}
      </button>
      <p role="status">
        {loose ? "Congratulations. You’ve been promoted to QA Engineer." : ""}
      </p>
    </div>
  );
}

export function Contact({ content: c, cv }: Profile & { cv: string }) {
  function attract(e: PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType !== "mouse") return;
    const target = e.currentTarget;
    const bounds = target.getBoundingClientRect();
    target.style.setProperty(
      "--dx",
      (e.clientX - bounds.left - bounds.width / 2) * 0.24 + "px",
    );
    target.style.setProperty(
      "--dy",
      (e.clientY - bounds.top - bounds.height / 2) * 0.24 + "px",
    );
  }
  return (
    <section id="contact">
      <div className="finale">
        <h2>
          Let’s build
          <br />
          <em>something.</em>
        </h2>
        <a
          className="magnet"
          href={"mailto:" + c.email}
          onPointerMove={attract}
          onPointerLeave={(e) => e.currentTarget.removeAttribute("style")}
        >
          <span>
            Get in touch <Arrow />
          </span>
        </a>
      </div>
      <a className="address" href={"mailto:" + c.email}>
        {c.email}
      </a>
      <div className="outro">
        {c.socials
          .filter((s) => s.href)
          .map((s) => (
            <a href={s.href} key={s.label} target="_blank" rel="noreferrer">
              {s.label} ↗
            </a>
          ))}
        <a download href={cv}>
          Download CV ↓
        </a>
        <a href="#top">Back to top ↑</a>
      </div>
    </section>
  );
}
