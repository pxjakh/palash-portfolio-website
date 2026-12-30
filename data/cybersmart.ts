import type { ProductPreview } from "./types";

export const cybersmart = {
  name: "CyberSmart Youth",
  role: "Founder",
  headline: "Teaching kids to outsmart scams",
  summary:
    "A free online program, run by two high schoolers, that teaches kids in grades 3 to 8 to spot scams and stay safe online, including scams made with AI.",
  siteUrl: "https://pxjakh.github.io/cybersmartyouth/",
  repoUrl: "https://github.com/pxjakh/cybersmartyouth",
  courses: [
    { grades: "Grades 3 to 5", title: "Be the Boss of Your Info" },
    { grades: "Grades 6 to 8", title: "Lock Down Your Digital Life" },
  ],
  format:
    "Each course takes about 30 minutes: a video, two quizzes, and a certificate. Free live classes start in February 2027.",
  preview: {
    image: "/previews/cybersmart.webp",
    alt: "The CyberSmart Youth home page",
    embed: { kind: "app", src: "https://pxjakh.github.io/cybersmartyouth/" },
  } as ProductPreview,
};

export interface ScamMessage {
  from: string;
  text: string;
  isTrick: boolean;
  clue: string;
}

/** Practice messages from the CyberSmart Youth site. All of them are made up. */
export const scamMessages: ScamMessage[] = [
  {
    from: "Star Coin Rewards",
    text: "You have been picked! Get 10,000 free coins. Log in within 5 minutes or lose them.",
    isTrick: true,
    clue: "A big prize and a big hurry are both there to stop you from thinking.",
  },
  {
    from: "Mom",
    text: "Practice ends at 5 today, not 5:30. I will be at the usual door.",
    isTrick: false,
    clue: "It asks for nothing secret, has no link and fits your day. If a plan ever feels odd, call and check.",
  },
  {
    from: "Maya from class",
    text: "omg vote for me in this contest!! you just have to sign in here so it counts",
    isTrick: true,
    clue: "Maya’s account may have been taken over. Ask her in person or call before you tap anything.",
  },
  {
    from: "City Library",
    text: "The book you reserved is ready. Pick it up at the front desk by Friday.",
    isTrick: false,
    clue: "You asked for the book, and there is no link, payment or password. You can check at the desk.",
  },
  {
    from: "Voice message from Grandpa",
    text: "It’s me. I’m in trouble and need gift cards right now. Please don’t tell anyone.",
    isTrick: true,
    clue: "AI can copy a voice. Hang up, call Grandpa on the number you know, and tell an adult.",
  },
];
