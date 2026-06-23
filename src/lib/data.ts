export const profile = {
  name: "Max Geddes",
  tagline: "Software Engineer & Professional AFL Footballer",
  email: "maxgeddes26@gmail.com",
  phone: "0490 173 057",
  linkedin: "https://www.linkedin.com/in/max-geddes/",
  bio: "I'm a Computer Science & Data Science graduate from the University of Sydney who also plays professional Australian Rules football for the Sydney Swans. I split my time between competing at an elite athletic level and building things with code — and I bring the same discipline, problem-solving, and drive to improve to both.",
};

export type Experience = {
  role: string;
  org: string;
  period: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Graduate, AI Tooling Team",
    org: "NAB",
    period: "Feb 2026 – Present",
    bullets: [
      "Working as part of NAB's graduate program on the team rolling out Claude as a general productivity tool to colleagues.",
      "Act as an in-house Claude expert, training colleagues on how to use it effectively in their day-to-day work.",
      "Consult with teams on using Claude to design and build automated business processes.",
    ],
  },
  {
    role: "VFL Player",
    org: "Sydney Swans",
    period: "2021 – Present",
    bullets: [
      "Consistently trained and played at a professional level.",
      "Passed on knowledge and experience to younger players coming into the program.",
      "Developed leadership skills to uphold positive culture and prosper.",
      "Continually learn and improve to optimise the resources available.",
    ],
  },
  {
    role: "Office Space Host",
    org: "Christie Spaces – Sydney",
    period: "2022 – 2023",
    bullets: [
      "Liaised with clients to ensure quality experience and exceed their expectations.",
      "Maintained strong relationships with clients to facilitate mutual growth.",
    ],
  },
  {
    role: "AFL Coach",
    org: "Sydney Swans Academy",
    period: "2019 – 2021",
    bullets: [
      "Worked in a cohesive team to ensure children were given a positive experience.",
      "Shared professional knowledge and experiences to help develop football abilities.",
    ],
  },
  {
    role: "NEAFL Player",
    org: "Sydney Swans",
    period: "2019 – 2020",
    bullets: [
      "Trained in a highly competitive and professional environment.",
      "Learnt from elite professionals with decade-long careers.",
    ],
  },
];

export type Project = {
  title: string;
  period: string;
  description: string[];
  tools: string[];
};

export const projects: Project[] = [
  {
    title: "Eye Tracking Gameplay",
    period: "2023",
    description: [
      "Read electromagnetic signals from eye movements to detect and classify them, then translated them into game input for Subway Surfers.",
      "Showcased and developed strong problem-solving skills.",
    ],
    tools: ["Python", "Scikit-learn"],
  },
  {
    title: "Analysis of Step Count Data",
    period: "2022",
    description: [
      "Performed a thorough statistical analysis to deliver tailored insights into individuals' step habits.",
      "Maintained version control with GitHub.",
    ],
    tools: ["Python", "Pandas", "NumPy"],
  },
  {
    title: "Search Algorithms",
    period: "2023",
    description: [
      "Explored all basic search algorithms to compare and contrast their various uses.",
      "Implemented DFS, BFS, IDS, and A*.",
    ],
    tools: ["Python"],
  },
];

export const education = {
  school: "University of Sydney",
  degree: "Bachelor of Science, majoring in Computer Science and Data Science",
  period: "2020 – 2024",
  coursework: [
    "Data Structures and Algorithms",
    "Machine Learning Algorithms",
    "Discrete Optimisation",
    "Number Theory",
    "Cryptography",
    "Computational Theory",
    "Statistical Analysis",
  ],
};

export const skills = {
  Languages: ["C", "Java", "SQL", "Python", "R"],
  Tools: ["Git", "BitBucket", "LaTeX", "Claude (Anthropic)"],
};

export const funFacts = [
  "I've played professional Australian football for the Sydney Swans since 2019, while completing a Computer Science degree on the side.",
  "I built a system that reads eye-movement signals and translates them into real-time game controls for Subway Surfers.",
  "I coached junior AFL academy players, which is where I first started passing on what I'd learned about leadership and culture.",
  "I love bringing an athlete's mindset — discipline, feedback loops, continuous improvement — into how I approach engineering problems.",
];
