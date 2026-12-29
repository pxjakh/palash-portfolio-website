export interface Course {
  name: string;
  note?: string;
}

export const school = {
  name: "South Forsyth High School",
  description:
    "I’m a sophomore in Cumming, Georgia, following three career pathways and building most of my schedule around economics, business, and computing.",
  pathways: ["Advanced Business", "Advanced Accounting", "Computer Science"],
  coursework: [
    {
      title: "This year",
      courses: [
        { name: "AP Precalculus" },
        { name: "AP Statistics" },
        { name: "AP Business" },
        { name: "AP World History" },
        { name: "AP Art History" },
        { name: "Accounting 1" },
        { name: "Introduction to Software Technology" },
      ],
    },
    {
      title: "Completed",
      courses: [
        { name: "AP Human Geography", note: "Exam score 5" },
        { name: "AP Psychology", note: "Exam score 5" },
        { name: "Introduction to Business & Technology" },
      ],
    },
  ] as {
    title: string;
    courses: Course[];
  }[],
};
