import Link from "next/link";
import Image from "next/image";
import { ExperiencePlayer } from "@/components/ExperiencePlayer";
import { HomeLink } from "@/components/HomeLink";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotifyPlayer } from "@/components/SpotifyPlayer";
import { getPortfolioContent } from "@/lib/firebase/server";

export const revalidate = 60;

export default async function HomePage() {
  const content = await getPortfolioContent();
  const projects = [...content.projects].sort((a, b) => a.order - b.order);
  const experience = [...content.experience].sort((a, b) => a.order - b.order);
  const marqueeText = "TYPESCRIPT · WEB COMPONENTS · LIT · MICRO FRONTENDS · REACT · NEXT.JS · VUE · NUXT · SSR · DESIGN SYSTEMS · STORYBOOK · WEB PERFORMANCE · WCAG · PRODUCT ENGINEERING";

  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="system-bar">
        <HomeLink className="system-logo" aria-label="Saim Akın Ankaralı, home">
          <span aria-hidden="true">■</span> ankarali.dev
        </HomeLink>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="system-status">AMSTERDAM, NL</span>
      </header>

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-kicker">
              {content.role} <span>/</span> {content.location}
            </p>
            <h1 id="hero-title">{content.heroTitle}</h1>
            <p className="hero-intro">{content.heroIntro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                View selected work <span aria-hidden="true">↘</span>
              </a>
              <a className="button button-secondary" href="/Saim_Akin_Ankarali_CV.pdf" download>
                Download CV
              </a>
            </div>
          </div>

          <div className="hero-console">
            <SpotifyPlayer title={content.spotifyTitle} url={content.spotifyUrl} />
            <div className="status-card">
              <div className="window-titlebar">
                <span>PROFILE.TXT</span>
              </div>
              <dl>
                <div>
                  <dt>NAME</dt>
                  <dd>{content.name}</dd>
                </div>
                <div>
                  <dt>FOCUS</dt>
                  <dd>Architecture / Performance / A11y</dd>
                </div>
                <div>
                  <dt>STATUS</dt>
                  <dd>{content.availability}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group}>
                {Array.from({ length: 4 }, (_, item) => (
                  <span key={item}>{marqueeText} <i>·</i></span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="section" id="work" aria-labelledby="work-title">
          <SectionHeading
            id="work-title"
            index="01"
            eyebrow="Selected work"
            title="Complex systems, clear interfaces."
            description="A selection of work across financial platforms, high-traffic products and founder-led software."
          />

          <div className="project-list">
            {projects.map((project, index) => (
              <article className={`project-card accent-${project.accent}`} key={project.id}>
                <div className="project-track" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="project-main">
                  <p className="eyebrow">{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul className="impact-list" aria-label="Project highlights">
                    {project.impact.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="project-meta">
                  <div className="tech-list" aria-label="Technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <Link className="text-link" href={`/work/${project.slug}`}>
                    Open case notes <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience" aria-labelledby="experience-title">
          <SectionHeading
            id="experience-title"
            index="02"
            eyebrow="Experience playlist"
            title="Six years in production."
            description="Select a track for the longer version."
          />

          <ExperiencePlayer experience={experience} />
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <SectionHeading id="about-title" index="03" eyebrow="Liner notes" title={content.aboutTitle} />
          <div className="about-grid">
            <div className="about-copy">
              {content.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <aside className="memory-card" aria-label="Personal influences">
              {content.portraitUrl ? (
                <figure className="portrait-card">
                  <Image src={content.portraitUrl} alt={content.name} width={720} height={880} sizes="(max-width: 900px) 80vw, 32vw" />
                  <figcaption>{content.name} / Amsterdam</figcaption>
                </figure>
              ) : (
                <div className="memory-tape" aria-hidden="true">
                  <span>SIDE A</span>
                  <div className="tape-reels"><i /><i /></div>
                  <small>96 / ∞</small>
                </div>
              )}
              <p>Nirvana / Metallica / Avril Lavigne / Evanescence / burned CDs, custom Winamp skins and carefully named MP3 folders.</p>
            </aside>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">04 · Contact</p>
          <h2 id="contact-title">Let&apos;s build something people can feel.</h2>
          <a className="contact-email" href={`mailto:${content.email}`}>
            {content.email} <span aria-hidden="true">↗</span>
          </a>
          <nav className="social-links" aria-label="Social links">
            {content.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} {content.name}</span>
        <span>Designed between clean code and loud guitars.</span>
      </footer>
    </div>
  );
}
