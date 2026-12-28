export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ankarali.dev",
);

export const siteName = "Saim Akın Ankaralı";

export const socialImage = {
  url: "/images/portrait-amsterdam.jpg",
  alt: "Saim Akın Ankaralı in Amsterdam",
  width: 2048,
  height: 1365,
};

export function workPath(slug: string) {
  return `/work/${encodeURIComponent(slug)}`;
}
