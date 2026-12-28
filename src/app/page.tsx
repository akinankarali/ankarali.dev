import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { PortfolioSite } from "@/components/PortfolioSite";
import { getPortfolioContent } from "@/lib/firebase/server";
import { siteName, siteUrl, socialImage } from "@/lib/seo";

export const revalidate = 60;

const title = `${siteName} | Senior Frontend Engineer in Amsterdam`;
const description =
  "Senior Frontend Engineer in Amsterdam building performant, accessible products, banking platforms and design systems.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName,
    title,
    description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

type HomePageProps = { searchParams: Promise<{ mode?: string }> };

export default async function HomePage({ searchParams }: HomePageProps) {
  const [content, params, brandSvg] = await Promise.all([
    getPortfolioContent(),
    searchParams,
    readFile(
      join(process.cwd(), "public/images/nomi-minerva/nomi-minerva.svg"),
      "utf8",
    ),
  ]);
  const mode = params.mode ?? (await cookies()).get("portfolio-mode")?.value;
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteUrl.origin,
    mainEntity: {
      "@type": "Person",
      name: content.name,
      jobTitle: content.role,
      description: content.heroIntro,
      image: new URL(content.portraitUrl || "/saim.jpg", siteUrl).href,
      sameAs: content.socials.map(({ href }) => href),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioSite
        content={content}
        brandSvg={brandSvg}
        initialRecruiterMode={mode === "recruiter"}
      />
    </>
  );
}
