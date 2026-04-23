export type WindowId =
  | "about"
  | "projects"
  | "skills"
  | "contact"
  | "certificates"
  | "journey";

export type ProfileLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  role: string;
  headline: string;
  summary: string;
  location: string;
  email: string;
  availability: string;
  focusAreas: string[];
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  links: ProfileLink[];
};

export type Project = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  status: string;
  repositoryUrl: string;
  demoUrl: string | null;
  highlights: string[];
  cover: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type ContactItem = {
  label: string;
  value: string;
  href: string;
  description: string;
};

export type Certificate = {
  id: string;
  name: string;
  issuer: string;
  category: string;
  issueDate: string;
  credentialUrl: string;
};

export type JourneySection = {
  title: string;
  items: {
    id: string;
    title: string;
    organization: string;
    period: string;
    description: string;
  }[];
};

export type PortfolioData = {
  profile: Profile;
  projects: Project[];
  skills: SkillGroup[];
  contact: ContactItem[];
  certificates: Certificate[];
  journey: JourneySection[];
};

export type DataSource = "api" | "fallback";
