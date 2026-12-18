import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cookies } from "next/headers";
import { PortfolioSite } from "@/components/PortfolioSite";
import { getPortfolioContent } from "@/lib/firebase/server";

export const revalidate = 60;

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
  return (
    <PortfolioSite
      content={content}
      brandSvg={brandSvg}
      initialRecruiterMode={mode === "recruiter"}
    />
  );
}
