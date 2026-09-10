import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Saim Akın Ankaralı | Front-End Engineer",
    short_name: "ankarali.dev",
    description: "Portfolio of Front-End Engineer Saim Akın Ankaralı.",
    start_url: "/",
    display: "standalone",
    background_color: "#090b0a",
    theme_color: "#090b0a",
  };
}
