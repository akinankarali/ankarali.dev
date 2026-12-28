import type { Metadata } from "next";
import { ProjectPoster, WorkDiagram } from "@/components/ProjectArt";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPortfolioContent } from "@/lib/firebase/server";
import { siteName, socialImage, workPath } from "@/lib/seo";

export const revalidate = 60;

type WorkPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getPortfolioContent();
  const project = content.projects.find((item) => item.slug === slug);

  if (!project) return {};

  const path = workPath(project.slug);
  const title = `${project.title} | ${siteName}`;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: path,
      siteName,
      title,
      description: project.summary,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: [socialImage],
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const content = await getPortfolioContent();
  const project = content.projects.find((item) => item.slug === slug);

  if (!project) notFound();
  const professional = ["ing-affluent", "kariyer-performance"].includes(
    project.id,
  );

  return (
    <main className={`case-page accent-${project.accent}`}>
      <header className="case-topbar">
        <Link href={professional ? "/#experience" : "/#projects"}>
          ← Back to selected work
        </Link>
        <span>ankarali.dev</span>
      </header>

      <article>
        <div className="case-opening">
          <header className="case-hero">
            <p className="eyebrow">{project.eyebrow}</p>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
          </header>
          {professional ? (
            <WorkDiagram performance={project.id === "kariyer-performance"} />
          ) : (
            <ProjectPoster project={project} />
          )}
        </div>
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
                  {project.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
          <aside>
            <section>
              <h2>Highlights</h2>
              <ul>
                {project.impact.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>Stack</h2>
              <p>{project.technologies.join(" · ")}</p>
            </section>
            {project.href ? (
              <a
                className="button button-primary"
                href={project.href}
                target="_blank"
                rel="noreferrer"
              >
                {project.hrefLabel ?? "Visit project"} ↗
              </a>
            ) : null}
          </aside>
        </div>
      </article>
    </main>
  );
}
