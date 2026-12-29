import type { ExperienceGroup } from "./types";

export const experience: ExperienceGroup[] = [
  {
    id: "economics",
    icon: "economics",
    title: "Economics & Finance",
    summary: "Research, case competitions, and applied math.",
    entries: [
      {
        title: "1st Place in Georgia",
        meta: "Sep 2026",
        detail: "Economics Division, Georgia Social Studies Fair.",
      },
      {
        title: "Harvard Crimson Global Case Competition",
        meta: "HCGCC '26",
        detail: "Regional submission.",
      },
      {
        title: "South Forsyth Economics Team",
        detail: "Competes with the school team.",
        points: ["NEE", "YEI", "NEC"],
      },
      { title: "Young Investors Cup", detail: "Participant." },
      {
        title: "Take AIM",
        meta: "Georgia Tech & INFORMS",
        detail: "Reached the Presentation Stage with Team Math4Life.",
      },
    ],
  },
  {
    id: "fbla",
    icon: "fbla",
    title: "FBLA",
    summary: "Leading a squad and competing in finance events.",
    entries: [
      { title: "Squad Leader", meta: "2026–2027", detail: "Leads an FBLA squad." },
      {
        title: "3rd Place, Financial Planning",
        meta: "9th grade",
        detail: "Placed third in the Financial Planning event.",
      },
      {
        title: "Competition events",
        detail: "Competing in three events.",
        points: ["Accounting", "Personal Finance", "Sales Presentation"],
      },
      { title: "BAA Levels 1–3", detail: "Levels 1, 2, and 3 of the BAA." },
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
        points: ["Stanford", "Georgetown Spring", "Harvard"],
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
        detail: "Directed weekly meetings for 150+ scouts.",
      },
      {
        title: "ILST Instructor",
        detail: "Taught a leadership training session.",
        points: ["25 scouts", "40 slides", "3 interactive games"],
      },
      {
        title: "Troop Scribe and Patrol Leader",
        meta: "Former",
        detail: "Earlier leadership roles in Troop 415.",
      },
    ],
  },
  {
    id: "volunteering",
    icon: "volunteering",
    title: "Volunteering",
    summary: "Language exchange and the local library.",
    entries: [
      {
        title: "ENGin Speaking Buddy",
        meta: "Weekly",
        detail: "Runs weekly conversational English sessions.",
      },
      {
        title: "Teen Advisory Board",
        meta: "Sharon Forks Library",
        detail: "Serves on the board at Forsyth County Public Library.",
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
