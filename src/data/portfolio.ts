import type {
  ClientProjectEntry,
  ContactChannel,
  ExperienceEntry,
  NavItem,
  ProjectEntry,
  TechnologyGroup,
} from "@/types/portfolio";

export const SITE_IDENTITY = {
  wordmark: "KRISH.",
  name: "Krish",
  professionalHeadline: "Android Developer | Agentic AI & AI-Powered Systems",
  headline: "Building apps. Exploring AI. Turning ideas into products.",
  heroDescription:
    "I build Android applications and explore ways to create smarter software through Generative AI, AI integration, and Agentic AI.",
  role: "Android Developer | Agentic AI & AI-Powered Systems",
  educationShort: "B.Tech CST · MAIT · 2024–2028",
  institutionFull: "Maharaja Agrasen Institute of Technology (MAIT)",
  degreeFull: "B.Tech in Computer Science & Technology (CST)",
  educationDuration: "2024–2028",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const ABOUT_PARAGRAPHS: readonly string[] = [
  "I'm a Computer Science and Technology undergraduate at MAIT, interested in building software that solves real problems.",
  "I enjoy taking ideas from concept to working products, experimenting with emerging technologies, and continuously improving my development skills.",
  "My journey started with Android development, where I learned to build applications using Kotlin. I'm now expanding into Generative AI and Agentic AI, exploring how intelligent systems can make applications more capable and useful.",
  "I believe the best way to learn technology is to build with it.",
] as const;

export const PERSONAL_PROJECTS: readonly ProjectEntry[] = [
  {
    id: "acadexa",
    index: "01",
    title: "Acadexa",
    category: "School ERP SaaS",
    status: "Work in Progress",
    description:
      "A School ERP SaaS platform focused on simplifying school operations through a unified digital system.",
    developmentApproach: "AI-assisted development using Antigravity.",
    sourceUrl: "https://github.com/TaankKrish/Acadexa",
  },
  {
    id: "preptalk",
    index: "02",
    title: "PrepTalk",
    category: "Android & AI Integration",
    description:
      "An AI-powered mock interview coach designed to help users practise interviews, receive feedback, and improve their answers.",
    technologies: ["Kotlin", "Android Studio", "MVVM Architecture", "Groq API"],
    developmentApproach: "Independently developed in Android Studio.",
    sourceUrl: "https://github.com/TaankKrish/PrepTalk",
  },
  {
    id: "gym-app",
    index: "03",
    title: "Gym App",
    category: "Android Practice Project",
    description:
      "An Android practice project built to strengthen my understanding of mobile application development.",
    technologies: ["Kotlin", "Android Studio"],
    developmentApproach: "Independently developed in Android Studio.",
    sourceUrl: "https://github.com/TaankKrish/GymApp",
  },
  {
    id: "clauseshield",
    index: "04",
    title: "ClauseShield",
    category: "Document Intelligence",
    description:
      "A Document Intelligence System exploring AI-powered document understanding and analysis.",
    developmentApproach: "AI-assisted development using Antigravity.",
    sourceUrl: "https://github.com/TaankKrish/ClauseShield",
  },
] as const;

export const CLIENT_PROJECTS: readonly ClientProjectEntry[] = [
  {
    id: "adv-kuldeep",
    title: "ADV KULDEEP",
    category: "Client Project",
    description: "Website development project for a legal professional.",
    statusLabel: "Unpublished — live URL pending approval",
  },
] as const;

export const EXPERIENCE_TIMELINE: readonly ExperienceEntry[] = [
  {
    id: "education-mait",
    category: "Education",
    title: "B.Tech in Computer Science & Technology (CST)",
    organization: "Maharaja Agrasen Institute of Technology (MAIT)",
    period: "2024–2028",
    description:
      "Undergraduate degree in Computer Science & Technology, building foundations in software engineering, Android development, and emerging AI systems.",
  },
  {
    id: "sahitya-sanskriti-patrika",
    category: "Internship",
    title: "Intern",
    organization: "Sahitya Sanskriti Patrika",
    period: "3 August 2026 – 14 September 2026",
    description:
      "Worked on website development and digital publishing. Gained practical experience with WordPress and Hostinger.",
    websiteUrl:
      "https://sahityasanskritipatrika.com/%e0%a4%a4%e0%a4%95%e0%a4%a8%e0%a5%80%e0%a4%95%e0%a5%80-%e0%a4%b8%e0%a4%b9%e0%a4%af%e0%a5%8b%e0%a4%97%e0%a5%80/",
    websiteLabel: "Visit Website",
  },
  {
    id: "aws-student-builder-group",
    category: "Community",
    title: "AWS Student Builder Group, MAIT",
    organization: "Maharaja Agrasen Institute of Technology (MAIT)",
    period: "Leadership Progression",
    roleProgression: [
      { role: "Video Editor", stage: "Initial role" },
      { role: "Social Media Head", stage: "Previous role" },
      { role: "General Secretary", stage: "Current role" },
    ],
  },
] as const;

export const TECHNOLOGY_GROUPS: readonly TechnologyGroup[] = [
  {
    id: "mobile-development",
    title: "Mobile Development",
    items: ["Kotlin", "Android Development"],
  },
  {
    id: "programming",
    title: "Programming",
    items: ["Python"],
  },
  {
    id: "ai-development",
    title: "AI Development",
    items: ["Generative AI", "AI Integration"],
  },
  {
    id: "tools",
    title: "Tools",
    items: ["Git", "GitHub"],
  },
  {
    id: "currently-exploring",
    title: "Currently Exploring",
    isExploring: true,
    items: ["Agentic AI", "AI-powered systems"],
  },
] as const;

export const CREATIVE_INTERESTS: readonly string[] = [
  "Video editing",
  "Social media management",
  "Content creation",
] as const;

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: "chandrakrish2006@gmail.com",
    href: "mailto:chandrakrish2006@gmail.com",
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/TaankKrish",
    href: "https://github.com/TaankKrish",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/krrish2006",
    href: "https://www.linkedin.com/in/krrish2006/",
    external: true,
  },
] as const;
