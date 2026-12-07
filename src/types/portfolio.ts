export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  status: "placeholder" | "verified";
  stackLabel: string;
  yearLabel: string;
}

export type ExperienceCategory =
  | "Education"
  | "Internship"
  | "Freelance"
  | "Community";

export interface ExperienceEntry {
  id: string;
  category: ExperienceCategory;
  title: string;
  organization: string;
  period: string;
  description: string;
  isPlaceholder: boolean;
}

export interface TechnologyItem {
  name: string;
  context: string;
}

export interface TechnologyGroup {
  id: string;
  title: string;
  subtitle: string;
  items: TechnologyItem[];
}

export interface ContactChannel {
  id: "email" | "linkedin" | "github";
  label: string;
  value: string;
  href: string | null;
  isPlaceholder: boolean;
}
