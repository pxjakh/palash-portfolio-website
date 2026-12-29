import type { Project, ProjectCategory } from "./types";

export const projectFilters: ("All" | ProjectCategory)[] = [
  "All",
  "AI & Fintech",
  "Web / Hackathons",
  "Research",
];

export const projects: Project[] = [
  {
    id: "chaperone",
    title: "Chaperone",
    context: "Fiserv Future Techies Concept",
    date: "2026",
    categories: ["AI & Fintech"],
    summary:
      "A fintech AI concept that inspects purchases made by autonomous AI shopping agents and flags the ones that are unauthorized or manipulated.",
    flow: {
      inputs: ["AI shopping agent", "Purchase it initiates"],
      core: "Chaperone inspects",
      outputs: ["Unauthorized: flagged", "Manipulated: flagged"],
    },
    architecture: [
      "Sits between an autonomous shopping agent and the purchase it initiates.",
      "Inspects each purchase for two problems: the buyer never authorized it, or the agent was manipulated into it.",
      "Flags suspect purchases.",
    ],
    outcomes: ["Developed as a Fiserv Future Techies concept in 2026."],
    tags: ["AI agents", "Fintech", "Payments", "Fraud detection"],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "oneisland",
    title: "OneIsland",
    subtitle: "Resource Intelligence",
    context: "Hackathon",
    date: "Aug 2026",
    categories: ["Web / Hackathons"],
    summary:
      "Optimizes energy distribution and resource allocation on an isolated island.",
    flow: {
      inputs: ["Water", "Food", "Solar power", "Battery reserves"],
      core: "OneIsland",
      outputs: ["Shortages predicted", "Surplus matched to need"],
    },
    architecture: [
      "Tracks water, food, solar power, and battery reserves across island communities.",
      "Predicts shortages before a storm hits, with live storm tracking.",
      "Matches surplus to need, protecting critical medical needs first.",
    ],
    outcomes: ["Built for a hackathon in August 2026 and deployed on Vercel, with a live demo for Vanuatu."],
    tags: ["Vercel", "Optimization", "Energy", "Web app"],
    liveUrl: "https://one-island.vercel.app",
    repoUrl: null,
  },
  {
    id: "forsyth-hub",
    title: "Forsyth County Community Information & Resources Hub",
    context: "Technical blueprint and web platform concept",
    date: "Sep 2026",
    categories: ["Web / Hackathons", "Research"],
    summary:
      "One place for local parks, libraries, Scouting, human services, and business partnerships.",
    flow: {
      inputs: ["Parks & libraries", "Scouting", "Human services", "Business partners"],
      core: "Community hub",
      outputs: ["Forsyth County residents"],
    },
    architecture: [
      "Centralizes five kinds of local information: parks, libraries, Scouting, human services, and business partnerships.",
      "Pairs a technical blueprint with a web platform concept.",
    ],
    outcomes: ["Technical blueprint and web platform concept, September 2026."],
    tags: ["Civic tech", "Technical blueprint", "Web platform"],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "futureframe",
    title: "FutureFrame",
    subtitle: "Palash’s Newsletter",
    context: "Digital publication",
    date: "Jan 2026",
    categories: ["Research", "Web / Hackathons"],
    summary:
      "A custom-coded digital publication, featuring an essay on the economics of college.",
    flow: {
      inputs: ["Economics writing", "Custom code"],
      core: "FutureFrame",
      outputs: ["Essay: the economics of college"],
    },
    architecture: [
      "Custom-coded as a digital publication.",
      "Pairs economics writing with a hand-built site.",
    ],
    outcomes: ["Published an essay on the economics of college."],
    tags: ["Economics", "Essay", "Web publishing"],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "prototypes",
    title: "PricePact / SmartSwipe / 4PM",
    context: "Prototypes",
    date: null,
    categories: ["Web / Hackathons"],
    summary:
      "Prototype web and backend projects built with HTML, CSS, Supabase, Netlify, and Vercel.",
    flow: {
      inputs: ["PricePact", "SmartSwipe", "4PM"],
      core: "HTML, CSS & Supabase",
      outputs: ["Netlify", "Vercel"],
    },
    architecture: [
      "Front ends written in HTML and CSS.",
      "Supabase on the backend.",
      "Deployed through Netlify and Vercel.",
    ],
    outcomes: ["Three prototypes, on GitHub under pxjakh."],
    tags: ["HTML", "CSS", "Supabase", "Netlify", "Vercel"],
    liveUrl: null,
    repoUrl: "https://github.com/pxjakh",
  },
];
