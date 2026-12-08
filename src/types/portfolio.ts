export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  developmentApproach: string;
  technologies?: readonly string[];
  status?: "Work in Progress";
  sourceUrl?: string;
}

export interface ClientProjectEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  statusLabel: string;
  liveUrl?: string;
}

export type ExperienceCategory =
  | "Education"
  | "Internship"
  | "Community";

export interface RoleProgressionStep {
  role: string;
  stage: "Initial role" | "Previous role" | "Current role";
}

export interface ExperienceEntry {
  id: string;
  category: ExperienceCategory;
  title: string;
  organization: string;
  period: string;
  description?: string;
  roleProgression?: readonly RoleProgressionStep[];
  websiteUrl?: string;
  websiteLabel?: string;
}

export interface TechnologyGroup {
  id: string;
  title: string;
  isExploring?: boolean;
  items: readonly string[];
}

export interface ContactChannel {
  id: "email" | "github" | "linkedin";
  label: string;
  value: string;
  href: string;
  external: boolean;
}
