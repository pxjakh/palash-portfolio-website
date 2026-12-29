export type SectionId =
  | "top"
  | "about"
  | "projects"
  | "experience"
  | "writing"
  | "interests"
  | "contact";

export type ProjectCategory = "AI & Fintech" | "Web / Hackathons" | "Research";

export interface ProjectFlow {
  inputs: string[];
  core: string;
  outputs: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  context: string;
  date: string | null;
  categories: ProjectCategory[];
  summary: string;
  flow: ProjectFlow;
  /** How it is put together. */
  architecture: string[];
  /** What came out of it. */
  outcomes: string[];
  tags: string[];
  /** Leave null until there is a link. The button only appears when it is set. */
  liveUrl: string | null;
  repoUrl: string | null;
}

export interface ExperienceEntry {
  title: string;
  meta?: string;
  detail: string;
  points?: string[];
}

export type ExperienceIcon =
  | "economics"
  | "fbla"
  | "debate"
  | "scouts"
  | "volunteering"
  | "clubs";

export interface ExperienceGroup {
  id: string;
  icon: ExperienceIcon;
  title: string;
  summary: string;
  entries: ExperienceEntry[];
}

export type InterestIcon =
  | "markets"
  | "robotics"
  | "soccer"
  | "basketball"
  | "tennis"
  | "pickleball"
  | "biking"
  | "swimming"
  | "fishing"
  | "games"
  | "literature";

export interface Interest {
  label: string;
  icon: InterestIcon;
  size: "lg" | "md" | "sm";
}
