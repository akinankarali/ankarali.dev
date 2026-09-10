import type { PortfolioContent } from "@/types/portfolio";

export const seedContent: PortfolioContent = {
  version: 4,
  name: "Saim Akın Ankaralı",
  role: "Front-End Engineer",
  location: "Amsterdam, Netherlands",
  availability: "Open to meaningful product conversations",
  heroTitle: "I build interfaces for systems that matter.",
  heroIntro:
    "Front-End Engineer with 6+ years of experience shaping high-traffic products, banking platforms and accessible design systems.",
  aboutTitle: "Built on dial-up dreams and distorted guitars.",
  about: [
    "Born in 1996, I grew up in the sweet spot between Windows desktops, Winamp playlists and the sound of alternative rock. That era taught me to explore software by clicking everything, breaking things and putting them back together.",
    "Today I bring the same curiosity to production software: designing frontend architecture, improving performance, mentoring engineers and turning complex requirements into interfaces that feel simple.",
    "I am currently based in Amsterdam and build banking micro-frontends for ING Italy. Away from enterprise systems, I build products of my own, including NUMA, an emotional intelligence app released on the App Store.",
  ],
  email: "saimakinankarali@gmail.com",
  spotifyUrl: "https://open.spotify.com/playlist/2WZV17yU6xQ0JeI0inciBU",
  spotifyTitle: "Songs that raised me",
  portraitUrl: "",
  socials: [
    { label: "GitHub", href: "https://github.com/akinankarali" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/akinankarali/" },
    { label: "Medium", href: "https://medium.com/@saimakinankarali" },
  ],
  projects: [
    {
      id: "ing-affluent",
      slug: "banking-micro-frontends",
      order: 1,
      eyebrow: "ING Hubs Türkiye · ING Italy",
      title: "Frontend architecture for production banking journeys",
      summary:
        "Frontend architecture and reusable Web Components for customer-facing financial journeys in ING Italy's Affluent domain.",
      description: [
        "I design and build production micro-frontends including investment questionnaires, financial coaching tools, dashboards and proposal journeys.",
        "The work spans architecture, stakeholder collaboration, reusable component development, automated testing and occasional Java service contributions.",
      ],
      contributions: [
        "Designed the frontend structure and component architecture for the MiFID Questionnaire, My Money Coach, IRIS Dashboard and Proposal Creation journeys.",
        "Worked directly with ING Italy engineers and stakeholders on architectural decisions and technical design.",
        "Built reusable Lit and Storybook components aligned with the ING design system and WCAG standards.",
        "Implemented automated tests with Open Web Components and Sinon, and contributed to Azure DevOps CI/CD pipelines.",
        "Contributed to Java services when a feature or production issue crossed the frontend boundary.",
        "Mentored junior engineers through code reviews, technical sessions and day-to-day guidance.",
      ],
      impact: [
        "Multiple applications designed and built from the ground up",
        "Reusable Lit components aligned with the ING design system",
        "Accessibility-led delivery following WCAG standards",
      ],
      technologies: [
        "TypeScript",
        "Web Components",
        "Lit",
        "Storybook",
        "Micro Frontends",
        "Java",
        "Azure DevOps",
      ],
      accent: "green",
    },
    {
      id: "kariyer-performance",
      slug: "performance-at-scale",
      order: 2,
      eyebrow: "Kariyer.net · High-traffic platform",
      title: "Performance at scale for thousands of job seekers",
      summary:
        "Five years improving and rebuilding candidate-facing experiences used by approximately 13K to 25K people per day.",
      description: [
        "I led frontend work across job listings, job detail pages and the homepage within a component-based Vue and Nuxt SSR architecture.",
        "Performance work combined Lighthouse audits, image optimization, Core Web Vitals and emerging metrics such as Interaction to Next Paint.",
      ],
      contributions: [
        "Led frontend development and refactoring across job listings, job detail pages and the candidate homepage.",
        "Used Lighthouse, image optimization and Core Web Vitals work to improve page speed by approximately 20%.",
        "Monitored and optimized Interaction to Next Paint bottlenecks in high-traffic user journeys.",
        "Built reusable Vue, Nuxt and Storybook components for a server-rendered platform.",
        "Supported the team through code reviews, mentoring, knowledge-sharing sessions and Scrum Master responsibilities.",
      ],
      impact: [
        "30%+ performance improvement across critical journeys",
        "Approximately 20% page-speed improvement",
        "Reusable components, mentoring and frontend knowledge sharing",
      ],
      technologies: [
        "TypeScript",
        "Vue.js",
        "Nuxt.js",
        "SSR",
        "Storybook",
        "Jest",
        "Lighthouse",
      ],
      accent: "amber",
    },
    {
      id: "numa",
      slug: "numa",
      order: 3,
      eyebrow: "Founder project · App Store",
      title: "NUMA: from an idea to an international product",
      summary:
        "An emotional intelligence app that uses AI-assisted voice and text analysis to help people understand what they feel.",
      description: [
        "I own the full product lifecycle: product decisions, Flutter architecture, Node.js services, PostgreSQL, subscriptions, localization and production operations.",
        "NUMA is available across multiple markets and turns an intimate product idea into a dependable, privacy-conscious mobile experience.",
      ],
      contributions: [
        "Designed the product architecture across the Flutter and Dart client, Node.js services and PostgreSQL data layer.",
        "Integrated AI-assisted voice and text analysis into the core emotional reflection experience.",
        "Implemented RevenueCat subscriptions and localized the product for seven languages.",
        "Owned the full lifecycle from product decisions and implementation through App Store release and production operations.",
      ],
      impact: [
        "Launched to production on the App Store",
        "60+ active users across international markets",
        "Seven-language localization and subscription infrastructure",
      ],
      technologies: [
        "Flutter",
        "Dart",
        "Node.js",
        "PostgreSQL",
        "Firebase",
        "RevenueCat",
        "Google Cloud APIs",
      ],
      href: "https://apps.apple.com/us/app/numa-mental-coach/id6758020117",
      hrefLabel: "View on the App Store",
      accent: "violet",
    },
  ],
  experience: [
    {
      id: "ing",
      order: 1,
      company: "ING Hubs Türkiye",
      role: "Front-End Developer",
      period: "Feb 2025 / Present",
      summary:
        "Building production banking applications for ING Italy's Affluent team.",
      highlights: [
        "Own frontend structure and component architecture for multiple micro-frontends.",
        "Create reusable, accessible Web Components with Lit and Storybook.",
        "Mentor junior developers and contribute through technical presentations and code reviews.",
      ],
      technologies: ["TypeScript", "Lit", "Micro Frontends", "WCAG"],
    },
    {
      id: "kariyer",
      order: 2,
      company: "Kariyer.net",
      role: "Front-End Developer",
      period: "Feb 2020 / Feb 2025",
      summary:
        "Developed high-traffic candidate products and led performance-focused refactors.",
      highlights: [
        "Worked across core journeys serving approximately 13K to 25K daily users.",
        "Improved performance through Core Web Vitals, Lighthouse and INP analysis.",
        "Mentored engineers, facilitated knowledge sharing and served as Scrum Master.",
      ],
      technologies: ["Vue.js", "Nuxt.js", "SSR", "Storybook", "Jest"],
    },
    {
      id: "freelance",
      order: 3,
      company: "Fibabanka & Ödeal",
      role: "Freelance Software Engineer",
      period: "Nov 2023 / Nov 2024",
      summary:
        "Delivered production banking features and designed a product architecture from scratch.",
      highlights: [
        "Developed and maintained React and React Native banking features for Fibabanka.",
        "Designed Ödeal's frontend architecture with Next.js and TypeScript.",
        "Implemented supporting backend services in Go.",
      ],
      technologies: ["React", "React Native", "Next.js", "TypeScript", "Go"],
    },
  ],
};
