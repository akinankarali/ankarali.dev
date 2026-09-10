import { seedContent } from "./seed";
import type { PortfolioContent } from "@/types/portfolio";

export function normalizePortfolioContent(stored: Partial<PortfolioContent>): PortfolioContent {
  const projects = (stored.projects ?? seedContent.projects).map((project) => {
    const seedProject = seedContent.projects.find(
      (candidate) => candidate.id === project.id || candidate.slug === project.slug,
    );

    return {
      ...project,
      contributions: project.contributions ?? seedProject?.contributions ?? [],
    };
  });

  const merged: PortfolioContent = {
    ...seedContent,
    ...stored,
    socials: stored.socials ?? seedContent.socials,
    projects,
    experience: stored.experience ?? seedContent.experience,
  };

  if ((stored.version ?? 0) >= seedContent.version) return merged;

  return {
    ...merged,
    version: seedContent.version,
    about: merged.about.map((paragraph) =>
      paragraph.replace("products of my own—including", "products of my own, including"),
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
