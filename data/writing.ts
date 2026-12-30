import type { ProductPreview } from "./types";

export const featuredArticle: {
  title: string;
  publication: string;
  date: string;
  summary: string;
  url: string;
  preview: ProductPreview;
} = {
  title: "Can “Ghost Compute” Become the New Oil Futures?",
  publication: "The YEL Journal — Finance Desk",
  date: "Nov 2026",
  summary:
    "Examines whether unused GPU capacity could be traded and hedged like oil futures.",
  url: "https://yeljournal.org/article/can-ghost-compute-become-the-new-oil-futures",
  preview: {
    image: "/previews/ghost-compute.webp",
    alt: "The article’s title page in The YEL Journal, by Palash Jakhotia",
    embed: {
      kind: "article",
      src: "https://yeljournal.org/article/can-ghost-compute-become-the-new-oil-futures",
    },
  },
};
