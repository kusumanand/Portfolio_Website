export interface Profile {
  name: string;
  title: string;
  roles: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  githubUrl: string;
  githubLabel: string;
  linkedinUrl: string;
  linkedinLabel: string;
  resumeUrl: string;
}

export interface Role {
  id: string;
  position: string;
  company: string;
  period: string;
  /** ISO year-month, used for the <time> element. */
  dateTime: string;
  current?: boolean;
  points: string[];
  technologies: string[];
  /** Id of a certificate in `certificates.ts`, when one exists. */
  certificateId?: string;
}

export interface PreviewNode {
  label: string;
  value: string;
}

export interface CaseStudy {
  problem: string;
  solution: string;
  architecture: string;
  work: string;
  outcome: string;
}

export interface SpotlightStep {
  title: string;
  text: string;
}

export interface Project {
  id: string;
  title: string;
  tag: string;
  tagline: string;
  description: string;
  technologies: string[];
  contribution: string;
  highlights: string[];
  /** Verified public repository, when available. */
  githubUrl?: string;
  /** Verified deployment. Omit when none is known: no button is rendered. */
  liveUrl?: string;
  featured: boolean;
  /** Schematic of the stack shown as the project visual. */
  preview: PreviewNode[];
  caseStudy?: CaseStudy;
  spotlight?: SpotlightStep[];
}

export interface SkillCategory {
  id: string;
  category: string;
  badge: string;
  description: string;
  skills: string[];
}

export type EcoKey = "java" | "fullstack" | "ai";

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
  emphasis?: boolean;
  eco?: EcoKey;
}

export interface FlowStep {
  title: string;
  items: string[];
}

export type CertificateType = "Internship" | "Certification";

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  type: CertificateType;
  role?: string;
  duration?: string;
  date?: string;
  certId?: string;
  skills: string[];
  description: string;
  image: { src: string; width: number; height: number };
  thumb: { src: string; width: number; height: number };
  pdf: string;
  alt: string;
}

export type JourneyType = "edu" | "work" | "cert";

export interface JourneyItem {
  type: JourneyType;
  time: string;
  text: string;
}

export interface BuildArea {
  title: string;
  text: string;
}
