import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPortfolioContent } from "@/lib/firebase/server";

export const revalidate = 60;

type WorkPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getPortfolioContent();
  const project = content.projects.find((item) => item.slug === slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const content = await getPortfolioContent();
  const project = content.projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return (
    <main className={`case-page accent-${project.accent}`}>
      <header className="case-topbar">
        <Link href="/#work">← Back to selected work</Link>
        <span>CASE_NOTES/{project.slug.toUpperCase()}.TXT</span>
      </header>

      <article>
        <header className="case-hero">
          <p className="eyebrow">{project.eyebrow}</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
        </header>

        <div className="case-layout">
          <div className="case-story">
            <h2>The longer version</h2>
            {project.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {project.contributions.length > 0 ? (
              <section className="case-contributions">
                <h2>What I worked on</h2>
                <ul>
                  {project.contributions.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            ) : null}
          </div>
          <aside>
            <section>
              <h2>Impact</h2>
              <ul>
                {project.impact.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
            <section>
              <h2>Stack</h2>
              <p>{project.technologies.join(" · ")}</p>
            </section>
            {project.href ? (
              <a className="button button-primary" href={project.href} target="_blank" rel="noreferrer">
                {project.hrefLabel ?? "Visit project"} ↗
              </a>
            ) : null}
          </aside>
        </div>
      </article>
    </main>
  );
}
