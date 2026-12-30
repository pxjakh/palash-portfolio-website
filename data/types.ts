export type SectionId =
  | "top"
  | "about"
  | "interests"
  | "projects"
  | "cybersmart"
  | "hackathons"
  | "research"
  | "skills"
  | "certifications"
  | "journey"
  | "school"
  | "extracurriculars"
  | "awards"
  | "contact";

export interface Certification {
  name: string;
  issuer: string;
  issued: string;
  expires?: string;
  /** The public credential page. Null until there is one to link. */
  url: string | null;
}

export type ProjectCategory = "AI & Fintech" | "Web / Hackathons" | "Research";

export interface ProjectFlow {
  inputs: string[];
  core: string;
  outputs: string[];
}

/** A picture of the product, and what plays inside the frame when someone presses it. */
export interface ProductPreview {
  image: string;
  alt: string;
  /** "app" runs the real site in the frame. Use "video" when the site can't be embedded, and "article" for a page to read. */
  embed: { kind: "app" | "video" | "article"; src: string };
}

export interface Project {
  id: string;
  kind: "hackathon" | "concept";
  title: string;
  subtitle?: string;
  context: string;
  date: string | null;
  status?: "In progress" | "Submitted";
  categories: ProjectCategory[];
  summary: string;
  flow: ProjectFlow;
  /** How it is put together. */
  architecture: string[];
  /** What came out of it. */
  outcomes: string[];
  tags: string[];
  /** Links stay null until they exist. Each button only appears when its link is set. */
  liveUrl: string | null;
  repoUrl: string | null;
  devpostUrl: string | null;
  videoUrl: string | null;
  preview: ProductPreview | null;
}

export interface ExperienceEntry {
  title: string;
  meta?: string;
  detail: string;
  points?: string[];
  /** A write-up, certificate, or official page. Null means one is on the way. */
  link?: { label: string; url: string } | null;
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
  | "hiking"
  | "games"
  | "literature";

export interface Interest {
  label: string;
  icon: InterestIcon;
  size: "lg" | "md" | "sm";
}
