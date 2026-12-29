export const featuredArticle: {
  title: string;
  publication: string;
  date: string;
  summary: string;
  /** Leave null until the article has a public link. */
  url: string | null;
} = {
  title: "Can ‘Ghost Compute’ Become the New Oil Futures?",
  publication: "The YEL Journal — Finance Desk",
  date: "Nov 2026",
  summary:
    "Examines whether unused GPU capacity could be traded and hedged like oil futures.",
  url: null,
};

export const equityResearch = {
  title: "Independent equity research",
  summary:
    "20+ companies analyzed independently, including Costco, using ROIC–WACC spreads, CROCI, and market structure mechanics.",
  methods: ["ROIC–WACC spreads", "CROCI", "Market structure mechanics"],
};
