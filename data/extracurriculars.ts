import type { ExperienceGroup } from "./types";
import { cybersmart } from "./cybersmart";

export const extracurriculars: ExperienceGroup[] = [
  {
    id: "economics",
    icon: "economics",
    title: "Economics & Finance",
    summary: "Stock market game, case competition, and economics team.",
    entries: [
      {
        title: "Ithaca College High School Investment Competition",
        meta: "2026–2027",
        detail: "Currently competing in this stock market game.",
        link: {
          label: "About the competition",
          url: "https://www.ithaca.edu/academics/school-business/high-school-investment-competition",
        },
      },
      {
        title: "Harvard Crimson Global Case Competition",
        meta: "HCGCC ’26",
        detail: "Regional submission.",
        link: null,
      },
      {
        title: "South Forsyth Economics Team",
        meta: "Qualified",
        detail: "Qualified for the team. Upcoming competitions:",
        points: ["NEE", "YEI", "NEC"],
      },
    ],
  },
  {
    id: "fbla",
    icon: "fbla",
    title: "FBLA",
    summary: "Leading a squad and competing in business events.",
    entries: [
      { title: "Squad Leader", meta: "2026–2027", detail: "Leads an FBLA squad." },
      {
        title: "Sales Presentation",
        meta: "Athens",
        detail: "Qualified at South Forsyth High School and competed at Athens.",
      },
      {
        title: "Regional testing",
        meta: "Qualified",
        detail: "Qualified in two regional tests.",
        points: ["Accounting", "Personal Finance"],
      },
      {
        title: "Business Achievement Awards",
        meta: "Levels 1–3 complete",
        detail: "Now working on Level 4 through CyberSmart Youth.",
        link: { label: "Visit CyberSmart Youth", url: cybersmart.siteUrl },
      },
    ],
  },
  {
    id: "debate",
    icon: "debate",
    title: "Competitive Debate",
    summary: "Public Forum and Congressional Debate.",
    entries: [
      {
        title: "Tournament competitor",
        detail: "Competes in Public Forum and Congressional Debate.",
        points: ["Stanford", "Georgetown Spring (3–3 record)", "Harvard"],
      },
      {
        title: "Policy and economics casework",
        detail: "Writes cases on policy and economics topics.",
        points: ["AfCFTA", "Hyperscale data centers", "Federal sports betting"],
      },
      { title: "Judge", detail: "Judges novice rounds." },
    ],
  },
  {
    id: "scouts",
    icon: "scouts",
    title: "Boy Scouts of America",
    summary: "Troop 415. Working toward Eagle Scout.",
    entries: [
      {
        title: "Assistant Senior Patrol Leader of Programs",
        meta: "7 months",
        detail:
          "Ran the program side of the troop, directing weekly meetings for 150+ scouts.",
      },
      {
        title: "ILST Instructor",
        detail: "Taught an ILST module to 25 scouts.",
      },
      {
        title: "Troop Scribe",
        meta: "Former",
        detail: "Led troop communication reaching 300+ people.",
      },
      { title: "Patrol Leader", meta: "Former", detail: "Led a patrol in Troop 415." },
    ],
  },
  {
    id: "volunteering",
    icon: "volunteering",
    title: "Volunteering",
    summary: "Food, language, and the local library.",
    entries: [
      {
        title: "Meals by Grace",
        meta: "50 hours",
        detail: "Served 50 hours so far, and now volunteering every Sunday.",
      },
      {
        title: "ENGin Speaking Buddy",
        meta: "Weekly",
        detail: "Runs weekly conversational English sessions with a student in Ukraine.",
        link: { label: "About ENGin", url: "https://enginprogram.org/learn" },
      },
      {
        title: "Teen Advisory Board",
        meta: "2025–2026",
        detail:
          "Served on the board at Sharon Forks Library, part of Forsyth County Public Library.",
      },
    ],
  },
  {
    id: "clubs",
    icon: "clubs",
    title: "Clubs & Honor Societies",
    summary: "Memberships at school and beyond.",
    entries: [
      { title: "Honor societies", detail: "Member.", points: ["NTHS", "NSTEM"] },
      {
        title: "Clubs",
        detail: "Member.",
        points: ["Hack Club", "AI Club", "ENGin Club"],
      },
    ],
  },
];
