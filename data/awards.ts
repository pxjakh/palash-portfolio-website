export interface Award {
  place: string;
  title: string;
  detail: string;
  date?: string;
  /** A write-up or certificate. Null until there is one to link. */
  link: { label: string; url: string } | null;
}

export const awards: Award[] = [
  {
    place: "1st",
    title: "Economics Division, Georgia Social Studies Fair",
    detail: "First place in the state.",
    date: "Sep 2026",
    link: null,
  },
  {
    place: "Top 10",
    title: "Take AIM",
    detail:
      "Top 10 of 200 teams with Team Math4Life in the Georgia Tech and INFORMS analytics competition.",
    link: {
      label: "About Take AIM",
      url: "https://sites.google.com/view/informs-k-12-outreach-network/take-aim-competition",
    },
  },
  {
    place: "1st",
    title: "FBLA Sales Presentation",
    detail: "First at South Forsyth High School, then qualified for and competed at Athens.",
    link: null,
  },
  {
    place: "3rd",
    title: "FBLA Financial Planning",
    detail: "Third at South Forsyth High School.",
    date: "9th grade",
    link: null,
  },
];
