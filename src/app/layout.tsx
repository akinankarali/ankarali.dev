import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { siteName, siteUrl } from "@/lib/seo";
import "./globals.css";
import "./portfolio.css";
import "./creative.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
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
