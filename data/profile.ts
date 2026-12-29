import type { SectionId } from "./types";

export const profile = {
  name: "Palash Jakhotia",
  firstName: "Palash",
  lastName: "Jakhotia",
  classOf: "Class of 2029",
  school: "South Forsyth High School",
  location: "Cumming, GA",
  intro:
    "I work where AI, computer science, quantitative finance, and fintech meet.",
  roles: [
    "Quantitative Finance",
    "AI & Machine Learning",
    "Full-Stack Builder",
    "Economics Research",
  ],
  bio: "I’m a 10th-grade student building rigorous, reproducible financial tools and software systems. I’ve tracked the stock market since 5th grade.",
  pathways: ["Advanced Business", "Advanced Accounting", "Computer Science"],
  email: "palashjakhotia@gmail.com",
  github: { label: "github.com/pxjakh", url: "https://github.com/pxjakh" },
  linkedin: {
    label: "linkedin.com/in/palashjakhotia",
    url: "https://www.linkedin.com/in/palashjakhotia/",
  },
} as const;

export const sections: { id: SectionId; label: string }[] = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "writing", label: "Writing" },
  { id: "interests", label: "Interests" },
  { id: "contact", label: "Contact" },
];
