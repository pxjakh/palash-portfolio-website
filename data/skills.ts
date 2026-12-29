/** Each skill points to the work that shows it: a project drawer or a section. */
export interface Evidence {
  label: string;
  projectId?: string;
  href?: string;
}

export interface Skill {
  name: string;
  evidence: Evidence[];
}

const honestodds: Evidence = { label: "HonestOdds", projectId: "honestodds" };
const allheard: Evidence = { label: "AllHeard", projectId: "allheard" };
const lastwatt: Evidence = { label: "LastWatt", projectId: "lastwatt" };
const doppelneuron: Evidence = { label: "Doppelneuron", projectId: "doppelneuron" };
const shadebell: Evidence = { label: "ShadeBell", projectId: "shadebell" };
const oneisland: Evidence = { label: "OneIsland", projectId: "oneisland" };
const chaperone: Evidence = { label: "Chaperone", projectId: "chaperone" };
const cybersmart: Evidence = { label: "CyberSmart Youth", href: "#cybersmart" };
const article: Evidence = { label: "Ghost Compute article", href: "#research" };
const openai: Evidence = { label: "OpenAI Apply AI at Work", href: "#certifications" };
const accounting: Evidence = { label: "Accounting 1", href: "#school" };
const fbla: Evidence = { label: "FBLA", href: "#extracurriculars" };
const fair: Evidence = { label: "1st Place in Georgia, economics", href: "#awards" };
const takeAim: Evidence = { label: "Take AIM, Top 10", href: "#awards" };
const caseComp: Evidence = { label: "Harvard Crimson case", href: "#extracurriculars" };
const debate: Evidence = { label: "Competitive debate", href: "#extracurriculars" };
const scouts: Evidence = { label: "Scouting", href: "#extracurriculars" };
const engin: Evidence = { label: "ENGin", href: "#extracurriculars" };
const mos: Evidence = { label: "Microsoft Office Specialist", href: "#certifications" };

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Programming",
    skills: [
      { name: "Python", evidence: [honestodds, lastwatt] },
      { name: "JavaScript", evidence: [allheard, doppelneuron, shadebell, cybersmart] },
      { name: "HTML & CSS", evidence: [cybersmart, allheard, oneisland, shadebell] },
    ],
  },
  {
    title: "Data & AI",
    skills: [
      { name: "Machine learning", evidence: [honestodds] },
      { name: "Backtesting", evidence: [honestodds] },
      { name: "Optimization", evidence: [lastwatt, takeAim, shadebell] },
      { name: "Simulation", evidence: [doppelneuron, lastwatt, shadebell] },
      { name: "AI agents & workflows", evidence: [openai, chaperone] },
    ],
  },
  {
    title: "Finance & economics",
    skills: [
      { name: "Economic research", evidence: [fair, article] },
      { name: "Futures & hedging", evidence: [article] },
      { name: "Accounting", evidence: [accounting, fbla] },
      { name: "Financial planning", evidence: [fbla, honestodds] },
      { name: "Case analysis", evidence: [caseComp] },
    ],
  },
  {
    title: "Communication",
    skills: [
      { name: "Public speaking", evidence: [debate, fbla] },
      { name: "Writing", evidence: [article, debate] },
      { name: "Teaching", evidence: [cybersmart, scouts, engin] },
      { name: "Team leadership", evidence: [scouts, fbla, cybersmart] },
      { name: "PowerPoint", evidence: [mos] },
    ],
  },
];
