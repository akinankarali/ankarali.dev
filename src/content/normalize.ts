import { seedContent } from "./seed";
import type { PortfolioContent } from "@/types/portfolio";

export function normalizePortfolioContent(
  stored: Partial<PortfolioContent>,
): PortfolioContent {
  // Old portfolio documents predate the current CV. Keep the two case URLs stable.
  const migrateCareer = (stored.editorialRevision ?? 0) < 2;
  const experience = (stored.experience ?? seedContent.experience)
    .filter(
      (job) => job.id !== "freelance" && !/fibabanka|ödeal/i.test(job.company),
    )
    .map((job) =>
      migrateCareer
        ? (seedContent.experience.find((item) => item.id === job.id) ?? job)
        : job,
    );
  const projects = (stored.projects ?? seedContent.projects).map((project) => {
    const seedProject = seedContent.projects.find(
      (candidate) =>
        candidate.id === project.id || candidate.slug === project.slug,
    );

    if (
      migrateCareer &&
      seedProject &&
      ["ing-affluent", "kariyer-performance"].includes(seedProject.id)
    ) {
      return { ...seedProject, slug: project.slug, order: project.order };
    }
    return {
      ...project,
      contributions: project.contributions ?? seedProject?.contributions ?? [],
    };
  });

  if (!stored.editorialRevision) {
    for (const project of seedContent.projects.filter((p) => p.order >= 4)) {
      if (!projects.some((p) => p.id === project.id || p.slug === project.slug))
        projects.push(project);
    }
    stored = { ...stored, editorialRevision: 1 };
    if (stored.role === "Front-End Engineer") stored.role = seedContent.role;
    if (stored.availability === "Open to meaningful product conversations")
      stored.availability = seedContent.availability;
    if (stored.heroIntro?.startsWith("Front-End Engineer with 6+"))
      stored.heroIntro = seedContent.heroIntro;
    if (
      stored.aboutTitle === "Built on dial-up dreams and distorted guitars."
    ) {
      stored.aboutTitle = seedContent.aboutTitle;
      if (stored.about?.[0]?.startsWith("Born in 1996"))
        stored.about = seedContent.about;
    }
  }
  const merged: PortfolioContent = {
    ...seedContent,
    ...stored,
    socials: stored.socials ?? seedContent.socials,
    projects,
    experience,
    editorialRevision: seedContent.editorialRevision,
  };

  if ((stored.version ?? 0) >= seedContent.version) return merged;

  return {
    ...merged,
    version: seedContent.version,
    about: merged.about.map((paragraph) =>
      paragraph.replace(
        "products of my own—including",
        "products of my own, including",
      ),
    ),
    projects: merged.projects.map((project) => ({
      ...project,
      title: project.title.replace("NUMA—from", "NUMA: from"),
      summary: project.summary.replace("13K–25K", "13K to 25K"),
    })),
    experience: merged.experience.map((item) => ({
      ...item,
      period: item.period.replaceAll(" — ", " / "),
      highlights: item.highlights.map((highlight) =>
        highlight.replace("13K–25K", "13K to 25K"),
      ),
    })),
  };
}
