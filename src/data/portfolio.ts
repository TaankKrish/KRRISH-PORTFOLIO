import type {
  ContactChannel,
  ExperienceEntry,
  NavItem,
  ProjectEntry,
  TechnologyGroup,
} from "@/types/portfolio";

export const SITE_IDENTITY = {
  wordmark: "KRISH.",
  name: "Krish",
  headline: "Building ideas into intelligent experiences.",
  role: "Android Developer & AI Enthusiast",
  educationShort: "BTech CST · MAIT",
  institutionFull: "Maharaja Agrasen Institute of Technology",
  degreeFull: "BTech in Computer Science and Technology",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const ABOUT_PARAGRAPHS: readonly string[] = [
  "I'm a Computer Science and Technology student at Maharaja Agrasen Institute of Technology, passionate about building software, exploring emerging technologies and turning ideas into functional products.",
  "My journey started with Android development using Kotlin. Over time, my interests have expanded towards Generative AI, Agentic AI and intelligent software systems.",
  "I'm constantly learning, building and experimenting with new technologies.",
] as const;

export const PROJECT_PLACEHOLDERS: readonly ProjectEntry[] = [
  {
    id: "project-01",
    index: "01",
    title: "Project Placeholder 01",
    category: "Android / Software Engineering",
    summary:
      "Placeholder entry reserved for a verified project. Title, technical scope, and outcomes will be added in a later milestone.",
    status: "placeholder",
    stackLabel: "Stack to be added",
    yearLabel: "Pending verification",
  },
  {
    id: "project-02",
    index: "02",
    title: "Project Placeholder 02",
    category: "Generative AI / Agentic Systems",
    summary:
      "Placeholder entry reserved for a verified project. Title, technical scope, and outcomes will be added in a later milestone.",
    status: "placeholder",
    stackLabel: "Stack to be added",
    yearLabel: "Pending verification",
  },
  {
    id: "project-03",
    index: "03",
    title: "Project Placeholder 03",
    category: "Product Engineering",
    summary:
      "Placeholder entry reserved for a verified project. Title, technical scope, and outcomes will be added in a later milestone.",
    status: "placeholder",
    stackLabel: "Stack to be added",
    yearLabel: "Pending verification",
  },
] as const;

export const EXPERIENCE_TIMELINE: readonly ExperienceEntry[] = [
  {
    id: "education-mait",
    category: "Education",
    title: "BTech in Computer Science and Technology",
    organization: "Maharaja Agrasen Institute of Technology (MAIT)",
    period: "Ongoing",
    description:
      "Undergraduate studies in Computer Science and Technology, building core foundations in software engineering, systems, and mobile development.",
    isPlaceholder: false,
  },
  {
    id: "internship-placeholder",
    category: "Internship",
    title: "Internship Experience (Placeholder)",
    organization: "Organization to be added",
    period: "Timeline pending",
    description:
      "Placeholder slot for verified internship experience, responsibilities, and engineering contributions.",
    isPlaceholder: true,
  },
  {
    id: "freelance-placeholder",
    category: "Freelance",
    title: "Freelance Work (Placeholder)",
    organization: "Client / Project details to be added",
    period: "Timeline pending",
    description:
      "Placeholder slot for verified freelance engagements, product builds, and delivered work.",
    isPlaceholder: true,
  },
  {
    id: "community-placeholder",
    category: "Community",
    title: "Technical Community Involvement (Placeholder)",
    organization: "Community / Society details to be added",
    period: "Timeline pending",
    description:
      "Placeholder slot for verified technical community participation, workshops, or collaborative initiatives.",
    isPlaceholder: true,
  },
] as const;

export const TECHNOLOGY_GROUPS: readonly TechnologyGroup[] = [
  {
    id: "currently-used",
    title: "Currently Used",
    subtitle: "Core foundation for building software and Android applications.",
    items: [
      {
        name: "Kotlin",
        context: "Primary language for Android development",
      },
      {
        name: "Android Development",
        context: "Building native mobile interfaces and app workflows",
      },
      {
        name: "Object-Oriented Design",
        context: "Structuring maintainable application components",
      },
      {
        name: "Git & Version Control",
        context: "Collaborative workflows and iterative development",
      },
    ],
  },
  {
    id: "currently-exploring",
    title: "Currently Exploring",
    subtitle:
      "Emerging areas of active study, prototyping, and experimentation.",
    items: [
      {
        name: "Generative AI",
        context: "Foundation models, prompting, and applied intelligence",
      },
      {
        name: "Agentic AI",
        context: "Tool-using workflows and autonomous task orchestration",
      },
      {
        name: "Intelligent Software Systems",
        context: "Integrating AI capabilities into practical products",
      },
      {
        name: "Modern Web Architecture",
        context: "TypeScript, Next.js, and responsive product interfaces",
      },
    ],
  },
] as const;

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: "Email address — to be added",
    href: null,
    isPlaceholder: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/krrish2006",
    href: "https://www.linkedin.com/in/krrish2006/",
    isPlaceholder: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: "GitHub profile — URL to be added",
    href: null,
    isPlaceholder: true,
  },
] as const;
