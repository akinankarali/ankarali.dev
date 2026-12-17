import { cookies } from "next/headers";
import { PortfolioSite } from "@/components/PortfolioSite";
import { getPortfolioContent } from "@/lib/firebase/server";

export const revalidate = 60;

type HomePageProps = { searchParams: Promise<{ mode?: string }> };

export default async function HomePage({ searchParams }: HomePageProps) {
  const [content, params] = await Promise.all([
    getPortfolioContent(),
    searchParams,
  ]);
  const mode = params.mode ?? (await cookies()).get("portfolio-mode")?.value;
  return (
    <PortfolioSite
      content={content}
      initialRecruiterMode={mode === "recruiter"}
    />
  );
}
