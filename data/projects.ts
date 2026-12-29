import type { Project, ProjectCategory } from "./types";

export const projectFilters: ("All" | ProjectCategory)[] = [
  "All",
  "AI & Fintech",
  "Web / Hackathons",
  "Research",
];

export const projects: Project[] = [
  {
    id: "honestodds",
    kind: "hackathon",
    title: "HonestOdds",
    context: "AI in Finance hackathon",
    date: "Dec 2026",
    categories: ["AI & Fintech", "Web / Hackathons", "Research"],
    summary:
      "A goal calculator that checks its own odds. It estimates the chance your savings fall short, and holds back when the answer is shaky.",
    flow: {
      inputs: ["Your goal", "Market data since 1926"],
      core: "Five forecast models",
      outputs: ["Chance of falling short", "How much to trust it"],
    },
    architecture: [
      "Blends five forecasters: a textbook Monte Carlo, plain history, similar past periods, a quantile forest, and a regime simulation.",
      "Tests them on every month since 1960, using only figures that had been published by then.",
      "Shows a range, or no number at all, when inputs are stale or the models disagree.",
      "Runs entirely in the browser, with models fitted ahead of time in Python.",
    ],
    outcomes: [
      "Found that the learned models did not beat the textbook calculator, and were reliably worse at five years.",
      "Built that result into the product: the learned forecast appears only in months when its finished record is ahead.",
    ],
    tags: ["Python", "Machine learning", "Backtesting", "Risk"],
    liveUrl: "https://pxjakh.github.io/honestodds/",
    repoUrl: "https://github.com/pxjakh/honestodds",
    devpostUrl: null,
    videoUrl: null,
  },
  {
    id: "lastwatt",
    kind: "hackathon",
    title: "LastWatt",
    context: "HackOut! 2027",
    date: "Dec 2026",
    categories: ["Web / Hackathons"],
    summary:
      "Decides who can safely rely on one shared battery during a power cut, and gives each person a yes with times or a clear no.",
    flow: {
      inputs: ["Devices & needs", "Battery & sun"],
      core: "Exact solver",
      outputs: ["Separate safety check", "A yes or a clear no"],
    },
    architecture: [
      "An exact solver plans the night in 48 half-hours. A simpler planner takes over if it stalls.",
      "A separate checker tests every plan against eight rules before it can be published.",
      "Publishing stays blocked until everyone who would lose essential power has been told.",
      "Live failure drills break the system on purpose to show that it recovers.",
    ],
    outcomes: [
      "Met 89% of critical needs across 200 simulated nights. A first-come power strip met 27%.",
    ],
    tags: ["Python", "Optimization", "CP-SAT", "Energy"],
    liveUrl: "https://lastwatt.onrender.com",
    repoUrl: "https://github.com/pxjakh/lastwatt",
    devpostUrl: null,
    videoUrl: null,
  },
  {
    id: "doppelneuron",
    kind: "hackathon",
    title: "Doppelneuron",
    context: "NeuroQuest 2026",
    date: "Dec 2026",
    categories: ["Research", "Web / Hackathons"],
    summary:
      "Two simulated neurons fire alike but break under different stresses. Stress them live and guess which one fails.",
    flow: {
      inputs: ["Rhythm at rest", "Gentle potassium probe"],
      core: "Neuron model",
      outputs: ["Which neuron fails", "Which one keeps going"],
    },
    architecture: [
      "Simulates each cell with eight membrane currents and 13 state variables, using published crab neuron kinetics.",
      "Fits on 444 neurons, then scores forecasts on 938 held out from the start.",
      "Checks the solver against a separate implementation in Python.",
    ],
    outcomes: [
      "A gentle potassium nudge raised forecast accuracy (AUC) from 0.82 to 0.90 on held-out neurons.",
      "All results come from simulated neurons, not animal or human data.",
    ],
    tags: ["JavaScript", "Computational neuroscience", "Simulation"],
    liveUrl: "https://pxjakh.github.io/doppelneuron/dist/",
    repoUrl: "https://github.com/pxjakh/doppelneuron",
    devpostUrl: null,
    videoUrl: "https://github.com/pxjakh/doppelneuron/blob/main/demo/demo.mp4",
  },
  {
    id: "shadebell",
    kind: "hackathon",
    title: "ShadeBell",
    context: "UniHacks",
    date: "Dec 2026",
    categories: ["Web / Hackathons"],
    summary:
      "Moves lessons to cooler rooms and hours in schools without air conditioning, so extreme heat doesn’t have to close them.",
    flow: {
      inputs: ["School timetable", "Hourly weather"],
      core: "Heat model & planner",
      outputs: ["Cooler rooms", "Cooler hours"],
    },
    architecture: [
      "Estimates how hot each room feels through the day from its roof, airflow, shade, and number of students.",
      "Replans the timetable around the hottest rooms and hours.",
      "Works offline with no outside services.",
    ],
    outcomes: [
      "In a simulated city school using real Dhaka weather, cut student hours in dangerous heat by 80% while keeping every lesson hour.",
      "Tested where it fails: on the hottest day it barely helps, and if the heat model is wrong the typical cut falls to 44%.",
    ],
    tags: ["JavaScript", "Climate", "Scheduling", "Offline app"],
    liveUrl: null,
    repoUrl: "https://github.com/pxjakh/shadebell",
    devpostUrl: null,
    videoUrl: null,
  },
  {
    id: "oneisland",
    kind: "hackathon",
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
    outcomes: [
      "Built for a hackathon in August 2026 and deployed on Vercel, with a live demo for Vanuatu.",
    ],
    tags: ["Vercel", "Optimization", "Energy", "Web app"],
    liveUrl: "https://one-island.vercel.app",
    repoUrl: null,
    devpostUrl: null,
    videoUrl: null,
  },
  {
    id: "chaperone",
    kind: "concept",
    title: "Chaperone",
    context: "Fiserv Future Techies Concept",
    date: "2026",
    status: "In progress",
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
    outcomes: ["Still in progress, as a Fiserv Future Techies concept."],
    tags: ["AI agents", "Fintech", "Payments", "Fraud detection"],
    liveUrl: null,
    repoUrl: null,
    devpostUrl: null,
    videoUrl: null,
  },
];
