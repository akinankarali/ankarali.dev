import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ankarali.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Saim Akın Ankaralı | Front-End Engineer",
    template: "%s | Saim Akın Ankaralı",
  },
  description:
    "Front-End Engineer building performant, accessible products, banking platforms and design systems.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Saim Akın Ankaralı",
    title: "Saim Akın Ankaralı | Front-End Engineer",
    description:
      "High-traffic products, banking micro-frontends and products built from scratch.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saim Akın Ankaralı | Front-End Engineer",
    description:
      "High-traffic products, banking micro-frontends and products built from scratch.",
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#090b0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <Analytics />
      <body>{children}</body>
    </html>
  );
}
