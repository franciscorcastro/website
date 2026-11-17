export interface ExternalLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  name: string;
  featured: boolean;
  version: string;
  language: string;
  license: string;
  status: string;
  tagline: string;
  summary: string;
  highlights: string[];
  installLabel?: string;
  installCmd?: string;
  installNote?: string;
  previewLines?: string[];
  links: ExternalLink[];
}

export interface ExperienceItem {
  period: string;
  location: string;
  role: string;
  org: string;
  description: string;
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
  headline: string;
  location: string;
  status: string;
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
