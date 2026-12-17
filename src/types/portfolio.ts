export type SocialLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  slug: string;
  order: number;
  eyebrow: string;
  title: string;
  summary: string;
  description: string[];
  contributions: string[];
  impact: string[];
  technologies: string[];
  href?: string;
  hrefLabel?: string;
  accent: "green" | "amber" | "blue" | "violet";
};

export type Experience = {
  id: string;
  order: number;
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
};

export type PortfolioContent = {
  version: number;
  editorialRevision?: number;
  name: string;
  role: string;
  location: string;
  availability: string;
  heroTitle: string;
  heroIntro: string;
  aboutTitle: string;
  about: string[];
  email: string;
  spotifyUrl: string;
  spotifyTitle: string;
  portraitUrl: string;
  socials: SocialLink[];
  projects: Project[];
  experience: Experience[];
};
