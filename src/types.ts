export type Locale = "en" | "pt";

export interface ExternalLink {
  label: string;
  href: string;
}

export interface ProjectDeepDiveSection {
  title: string;
  body: string[];
  bullets?: string[];
  code?: string;
}

export interface ProjectDeepDive {
  overview: string;
  stack: { label: string; value: string }[];
  sections: ProjectDeepDiveSection[];
}

export interface Project {
  slug: string;
  name: string;
  kind?: "software" | "case-study";
  repo?: string;
  featured: boolean;
  version: string;
  language: string;
  license: string;
  status: string;
  tagline: string;
  summary: string;
  highlights: string[];
  quickCmd?: string;
  installLabel?: string;
  installCmd?: string;
  installNote?: string;
  previewLines?: string[];
  liveAppHref?: string;
  liveAppLabel?: string;
  sandbox?: "nbus";
  links: ExternalLink[];
  deepDive?: ProjectDeepDive;
}

export interface GithubRepoMeta {
  repo: string;
  stars: number;
  forks: number;
  pushedAt: string;
  defaultBranch: string;
  license: string | null;
  latestTag: string | null;
  latestPublishedAt: string | null;
  latestUrl: string | null;
  htmlUrl: string;
  fetchedAt: string;
}

export type GithubMetaMap = Record<string, GithubRepoMeta>;

export interface ExperienceItem {
  period: string;
  location: string;
  role: string;
  org: string;
  description: string;
  highlights?: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  note: string;
}

export interface VolunteeringItem {
  org: string;
  role: string;
  period: string;
  note: string;
}

export interface CertificationItem {
  name: string;
  authority: string;
  date: string;
  license: string;
  url: string;
  featured: boolean;
}

export interface PortfolioProfile {
  name: string;
  handle: string;
  email: string;
  roleTitle: string;
  subtitle: string;
  headline: string;
  location: string;
  status: string;
  openTo: string[];
  quickCmd: string;
  bio: string[];
  links: ExternalLink[];
  experience: ExperienceItem[];
  skillGroups: SkillGroup[];
  languages: LanguageItem[];
  education: EducationItem[];
  volunteering: VolunteeringItem[];
  certifications: CertificationItem[];
}
