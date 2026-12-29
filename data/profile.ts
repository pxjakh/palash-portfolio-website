import type { Certification, SectionId } from "./types";

export const profile = {
  name: "Palash Jakhotia",
  firstName: "Palash",
  lastName: "Jakhotia",
  classOf: "Class of 2029",
  school: "South Forsyth High School",
  location: "Cumming, GA",
  intro:
    "Aspiring to work where AI, computer science, quantitative finance, and fintech meet.",
  roles: [
    "Quantitative Finance",
    "AI & Machine Learning",
    "Full-Stack Builder",
    "Economics Research",
  ],
  bio: "I’m a 10th-grade student building rigorous, reproducible financial tools and software systems.",
  story:
    "I founded CyberSmart Youth, write about finance for The YEL Journal, and compete in economics, debate, and FBLA. I’m also working toward Eagle Scout with Troop 415.",
  certifications: [
    {
      name: "Apply AI at Work Pathway Completion",
      issuer: "OpenAI",
      issued: "Dec 2026",
      expires: "Jun 2027",
      url: null,
    },
    {
      name: "AI Foundations",
      issuer: "OpenAI",
      issued: "Dec 2026",
      expires: "Jun 2027",
      url: null,
    },
    {
      name: "Applied AI Foundations",
      issuer: "OpenAI",
      issued: "Dec 2026",
      expires: "Jun 2027",
      url: null,
    },
    {
      name: "Agents and Workflows",
      issuer: "OpenAI",
      issued: "Dec 2026",
      expires: "Jun 2027",
      url: null,
    },
    {
      name: "Claude Academy: Claude 101",
      issuer: "Anthropic",
      issued: "Dec 2026",
      url: null,
    },
    {
      name: "Claude Academy: Claude Code 101",
      issuer: "Anthropic",
      issued: "Dec 2026",
      url: null,
    },
    {
      name: "EY-Microsoft AI Skills Passport",
      issuer: "EY and Microsoft",
      issued: "Dec 2026",
      url: "/certificates/ai-skills-passport.pdf",
    },
    {
      name: "Microsoft Office Specialist: PowerPoint Associate",
      issuer: "Microsoft",
      issued: "Apr 2026",
      expires: "Apr 2031",
      url: null,
    },
  ] as Certification[],
  email: "palashjakhotia@gmail.com",
  github: { label: "github.com/pxjakh", url: "https://github.com/pxjakh" },
  linkedin: {
    label: "linkedin.com/in/palashjakhotia",
    url: "https://www.linkedin.com/in/palashjakhotia/",
  },
  devpost: {
    label: "devpost.com/palashjakhotia",
    url: "https://devpost.com/palashjakhotia",
  },
};

/** `nested` parts sit inside another section, so only the command palette lists them. */
export const sections: { id: SectionId; label: string; nested?: true }[] = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "interests", label: "Interests", nested: true },
  { id: "projects", label: "Projects" },
  { id: "cybersmart", label: "CyberSmart Youth", nested: true },
  { id: "hackathons", label: "Hackathons", nested: true },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications", nested: true },
  { id: "journey", label: "Journey" },
  { id: "school", label: "School", nested: true },
  { id: "extracurriculars", label: "Extracurriculars", nested: true },
  { id: "awards", label: "Awards", nested: true },
  { id: "contact", label: "Contact" },
];
