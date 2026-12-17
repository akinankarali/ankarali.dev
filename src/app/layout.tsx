import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./portfolio.css";
import "./creative.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ankarali.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Saim Akın Ankaralı | Senior Frontend Engineer in Amsterdam",
    template: "%s | Saim Akın Ankaralı",
  },
  description:
    "Senior Frontend Engineer in Amsterdam building performant, accessible products, banking platforms and design systems.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Saim Akın Ankaralı",
    title: "Saim Akın Ankaralı | Senior Frontend Engineer in Amsterdam",
    description:
      "High-traffic products, banking micro-frontends and products built from scratch.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saim Akın Ankaralı | Senior Frontend Engineer in Amsterdam",
    description:
      "High-traffic products, banking micro-frontends and products built from scratch.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#F1F0EA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {children}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
