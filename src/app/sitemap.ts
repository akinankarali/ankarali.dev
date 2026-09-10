import type { MetadataRoute } from "next";
import { getPortfolioContent } from "@/lib/firebase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ankarali.dev";
  const content = await getPortfolioContent();
  return [
    { url: baseUrl, changeFrequency: "monthly", priority: 1 },
    ...content.projects.map((project) => ({
      url: `${baseUrl}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
