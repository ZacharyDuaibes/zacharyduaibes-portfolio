// All facts below come from Zachary_Duaibes_Resume.pdf (public/Zachary_Duaibes_Resume.pdf).
// Anything the Resume doesn't state is marked TODO rather than invented.

export const profile = {
  name: "Zachary Duaibes",
  firstName: "Zachary",
  lastName: "Duaibes",
  headline: "Backend, infrastructure & ML engineer studying Computer Science at Carleton.",
  location: "Ottawa, ON",
  email: "duaibeszachary@gmail.com",
  links: {
    github: "https://github.com/ZacharyDuaibes",
    linkedin: "https://linkedin.com/in/zachary-duaibes",
    resume: "/Zachary_Duaibes_Resume.pdf",
  },
  // TODO: replace with the production domain once the site is deployed.
  siteUrl: "https://zacharyduaibes-portfolio.vercel.app",
  shirtNumber: "16",
  position: "Backend / Infra / ML",
  club: "Carleton CS",
  education: {
    school: "Carleton University",
    degree: "Honours BSc Computer Science",
    concentration: "AI/ML",
    gpa: "3.90/4.00",
    coop: true,
    standing: "Fourth-Year Standing",
    // TODO: the Resume PDF in public/ still lists "Apr 2028"; replace it with an updated copy.
    period: "Sep 2023 – Dec 2027",
    location: "Ottawa, ON",
  },
} as const;

export type Role = {
  /** Stable slug for deep links, e.g. /?view=room&item=ross-video. */
  id: string;
  /** Short label for pegs and the command palette. */
  short: string;
  org: string;
  title: string;
  team?: string;
  period: string;
  location: string;
  stack: string[];
  points: string[];
  href?: string;
};

// Chronological order — the timeline reads as a "season".
export const experience: Role[] = [
  {
    id: "government-of-canada",
    short: "Gov. of Canada",
    org: "Government of Canada",
    title: "Research Analyst Intern",
    team: "Data Automation & Analytics",
    period: "May 2024 – Aug 2024",
    location: "Toronto, ON",
    stack: ["HTML", "Power BI", "DAX"],
    points: [
      "Replaced Word macros with HTML processing, cutting document conversion time by 99%.",
      "Automated Power BI reporting for 15+ employees.",
      "Wrote a staff guide and documented the code for handoff.",
    ],
  },
  {
    id: "ribbon",
    short: "Ribbon",
    org: "Ribbon Communications",
    title: "Linux Systems Engineer Intern",
    team: "Cloud & Infrastructure Engineering",
    period: "May 2025 – Dec 2025",
    location: "Ottawa, ON",
    stack: ["Python", "Flask", "React", "MongoDB", "KVM"],
    points: [
      "Built a self-service platform to archive and restore 50+ KVM VMs for debugging.",
      "Automated VM offloading with Python and rsync, freeing 20+ TB.",
      "Standardized archive names for 10+ engineers.",
    ],
  },
  {
    id: "zmwebdevs",
    short: "ZMWebdevs",
    org: "ZMWebdevs",
    title: "Co-Founder & Web Consultant",
    // TODO: add the start month — the Resume only lists "2026 – Present".
    period: "2026 – Present",
    location: "Remote",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    points: [
      "Launched sites with 5,000+ views and a reported 30% lift in leads.",
      "Set project priorities with clients and refined sites from feedback.",
    ],
    href: "https://zmwebdevs.vercel.app/",
  },
  {
    id: "ross-video",
    short: "Ross Video",
    org: "Ross Video",
    title: "Software Engineer Intern",
    team: "R&D Operations Group",
    period: "May 2026 – Aug 2026",
    location: "Ottawa, ON",
    stack: ["Go", "REST", "gRPC", "Protocol Buffers"],
    points: [
      "Added Catena language packs through 4 REST and 2 gRPC operations.",
      "Standardized 17 status codes to meet SMPTE ST 2138.",
      "Hardened REST body parsing and added 3 regression tests.",
    ],
  },
  {
    id: "carleton-ta",
    short: "Carleton TA",
    org: "Carleton University",
    title: "Teaching Assistant",
    team: "COMP 2404",
    period: "Sep 2026 – Present",
    location: "Ottawa, ON",
    stack: ["C++"],
    points: [
      "Lead C++ tutorials for 70 students across 2 sections.",
      "Hold office hours and grade coursework.",
    ],
  },
];

/** A dot on the pitch: one real component of the project, placed by layer. */
export type Component = {
  label: string;
  /** keeper = foundation, defence = data & reliability, midfield = core logic, attack = interfaces. */
  line: "keeper" | "defence" | "midfield" | "attack";
  /** What it highlights in the card: "chip:<tech>", "bullet:<index>", "stat:<label>", or "tagline". */
  ref: string;
  planned?: boolean;
};

export type Project = {
  id: string;
  /** Short tab label; never truncated. */
  short: string;
  name: string;
  tagline: string;
  date: string;
  stack: string[];
  planned?: string[];
  points: string[];
  href: string;
  badge?: string;
  /** Qualitative "match rating" strip: Resume facts only, no invented scores. */
  rating: { label: string; value: string }[];
  /** The role highlighted by the gold 16 dot. */
  role: string;
  pitchRole?: string;
  lineup: Component[];
};

export const projects: Project[] = [
  {
    id: "terminal-ai",
    short: "Terminal AI",
    role: "Built the zsh integration and history-based command ranking.",
    pitchRole: "zsh tools",
    lineup: [
      { label: "Python", line: "keeper", ref: "chip:Python" },
      { label: "SQLite", line: "defence", ref: "chip:SQLite" },
      { label: "Jobs", line: "defence", ref: "bullet:1" },
      { label: "77 tests", line: "defence", ref: "stat:Tests" },
      { label: "CI", line: "defence", ref: "stat:CI" },
      { label: "Groq API", line: "midfield", ref: "chip:Groq API" },
      { label: "Explain", line: "midfield", ref: "bullet:0" },
      { label: "Ranking", line: "midfield", ref: "bullet:0" },
      { label: "zsh plugin", line: "attack", ref: "chip:zsh" },
      { label: "CLI", line: "attack", ref: "tagline" },
    ],
    name: "AI Terminal Assistant",
    tagline: "ata suggests shell commands inside zsh.",
    date: "Sep 2026",
    stack: ["Python", "zsh", "SQLite", "Groq API"],
    points: [
      "Explains shell commands and ranks autocomplete from 3 history sources.",
      "Runs model requests in background jobs.",
    ],
    href: "https://github.com/ZacharyDuaibes/ai-terminal-assistant",
    rating: [
      { label: "Focus", value: "Developer tooling" },
      { label: "Tests", value: "77 tests" },
      { label: "CI", value: "macOS + Linux" },
    ],
  },
  {
    id: "stock-engine",
    short: "Stock Engine",
    role: "Built CSV ingestion, position ranking and price-shock analysis.",
    pitchRole: "Analysis",
    lineup: [
      { label: "Python", line: "keeper", ref: "chip:Python" },
      { label: "CSV import", line: "defence", ref: "bullet:0" },
      { label: "PostgreSQL", line: "defence", ref: "chip:PostgreSQL", planned: true },
      { label: "Redis", line: "defence", ref: "chip:Redis", planned: true },
      { label: "Docker", line: "defence", ref: "chip:Docker", planned: true },
      { label: "Weights", line: "midfield", ref: "bullet:0" },
      { label: "Shocks", line: "midfield", ref: "stat:Focus" },
      { label: "CLI", line: "attack", ref: "tagline" },
      { label: "FastAPI", line: "attack", ref: "chip:FastAPI", planned: true },
      { label: "Go/gRPC", line: "attack", ref: "chip:Go/gRPC", planned: true },
    ],
    name: "Stock Decision Engine",
    tagline: "The Stock Decision Engine analyses portfolios from the command line.",
    date: "In progress",
    stack: ["Python"],
    planned: ["FastAPI", "PostgreSQL", "Redis", "Docker", "Go/gRPC"],
    points: [
      "Imports CSV holdings, merges duplicate tickers, and ranks positions by weight.",
      "Shows how each holding contributes to gains or losses across a scenario.",
    ],
    href: "https://github.com/ZacharyDuaibes/Stock-Decision-Engine",
    rating: [
      { label: "Stage", value: "In progress" },
      { label: "Focus", value: "Price-shock simulation" },
      { label: "Plan", value: "API + data services" },
    ],
  },
  {
    id: "polaris",
    short: "Polaris",
    role: "Built the fleet dashboard",
    pitchRole: "Fleet dashboard",
    lineup: [
      { label: "TypeScript", line: "keeper", ref: "chip:TypeScript" },
      { label: "MongoDB", line: "defence", ref: "chip:MongoDB" },
      { label: "Express.js", line: "defence", ref: "chip:Express.js" },
      { label: "Solana fees", line: "defence", ref: "bullet:0" },
      { label: "Routing", line: "midfield", ref: "bullet:0" },
      { label: "Charging nodes", line: "midfield", ref: "bullet:0" },
      { label: "4 APIs", line: "midfield", ref: "stat:APIs" },
      { label: "React dashboard", line: "attack", ref: "chip:React" },
      { label: "150+ drones", line: "attack", ref: "stat:Scale" },
      { label: "Live demo", line: "attack", ref: "bullet:1" },
    ],
    name: "Polaris",
    tagline: "Polaris coordinates shared infrastructure for commercial drone fleets.",
    date: "Mar 2026",
    stack: ["React", "TypeScript", "Express.js", "MongoDB"],
    points: [
      "Supports multi-company routing, a charging marketplace, and simulated Solana fees.",
      "Presented the AeroPitch business case in a live demo.",
    ],
    // TODO: the Resume links the `fix/local-auth-sim-map` branch; confirm whether the repo root is the right target.
    href: "https://github.com/ZacharyDuaibes/Polaris",
    badge: "Top 3 · McGill AeroHacks",
    rating: [
      { label: "Scale", value: "150+ drones" },
      { label: "APIs", value: "4 APIs" },
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Python", "Go", "C/C++", "JavaScript", "TypeScript", "SQL", "HTML/CSS"],
  },
  {
    group: "Frameworks & Libraries",
    items: ["React", "Next.js", "Node.js", "Express.js", "Flask", "FastAPI"],
  },
  {
    group: "APIs & Databases",
    items: ["REST", "gRPC", "Protocol Buffers", "PostgreSQL", "MongoDB", "SQLite"],
  },
  {
    group: "Tools & Platforms",
    items: ["Git", "GitHub", "Linux", "Docker", "Vercel", "Apache", "Cursor"],
  },
];

const internships = experience.filter((role) => /intern/i.test(role.title)).length;

// Player-card stats, all taken from the Resume.
export const playerStats = [
  { label: "GPA", value: profile.education.gpa.split("/")[0] },
  { label: "Internships", value: String(internships) },
  { label: "AeroHacks", value: "Top 3" },
];

const current = experience.filter((role) => role.period.includes("Present"));

// Current roles for the Dressing Room fact grid.
export const currentRoles = [
  ...[...current].reverse().map((role, i) => ({
    label: i === 0 ? "Now playing" : "Also on",
    value: `${role.title} · ${role.short}`,
  })),
];

export const sections = [
  { key: "about", label: "About" },
  { key: "season", label: "Experience" },
  { key: "highlights", label: "Projects" },
  { key: "squad", label: "Skills" },
  { key: "contact", label: "Contact" },
] as const;
