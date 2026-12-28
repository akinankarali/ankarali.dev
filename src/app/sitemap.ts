import type { MetadataRoute } from "next";
import { getPortfolioContent } from "@/lib/firebase/server";
import { siteUrl, workPath } from "@/lib/seo";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects } = await getPortfolioContent();
  const slugs = new Set(projects.map(({ slug }) => slug).filter(Boolean));

  return [
    { url: siteUrl.origin },
    ...Array.from(slugs, (slug) => ({
      url: new URL(workPath(slug), siteUrl).href,
    })),
  ];
}
