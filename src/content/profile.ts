// All facts below come from Zachary_Duaibes_Resume.pdf (public/Zachary_Duaibes_Resume.pdf).
// Anything the résumé doesn't state is marked TODO rather than invented.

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
  siteUrl: "https://zacharyduaibes.vercel.app",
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
    // TODO: the résumé PDF in public/ still lists "Apr 2028"; replace it with an updated copy.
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
  /** One-line match commentary for the pass-the-ball moment. Résumé facts only. */
  commentary: string;
};

// Chronological order — the timeline reads as a "season".
export const experience: Role[] = [
  {
    id: "government-of-canada",
    short: "Gov. of Canada",
    commentary: "Kick-off in Toronto: Duaibes opens at the Government of Canada and cuts document conversion time by 99%.",
    org: "Government of Canada",
    title: "Research Analyst Intern",
    team: "Data Automation & Analytics",
    period: "May 2024 – Aug 2024",
    location: "Toronto, ON",
    stack: ["HTML", "Power BI", "DAX"],
    points: [
      "Automated document conversion using HTML processing in place of Word macros, cutting conversion time by 99%.",
      "Built self-updating Power BI dashboards using DAX, delivering automated reporting for 15+ employees.",
      "Prepared handoff documentation with a user guide for staff and inline code comments to guide future changes.",
    ],
  },
  {
    id: "ribbon",
    short: "Ribbon",
    commentary: "Duaibes plays it into Ribbon Communications: 50+ KVM machines archived, 20+ TB of storage freed.",
    org: "Ribbon Communications",
    title: "Linux Systems Engineer Intern",
    team: "Cloud & Infrastructure Engineering",
    period: "May 2025 – Dec 2025",
    location: "Ottawa, ON",
    stack: ["Python", "Flask", "React", "MongoDB", "KVM"],
    points: [
      "Built a full-stack Flask/React self-service platform for archiving and restoring 50+ KVM virtual machines that engineers use to reproduce customer issues.",
      "Automated on-demand VM storage offloading with Python, SFTP, and rsync, freeing up 20+ TB of storage.",
      "Standardized VM archive naming so 10+ engineers could locate them easily.",
    ],
  },
  {
    id: "zmwebdevs",
    short: "ZMWebdevs",
    commentary: "A one-two with ZMWebdevs: co-founded, and client sites live with 5000+ views.",
    org: "ZMWebdevs",
    title: "Co-Founder & Web Consultant",
    // TODO: add the start month — the résumé only lists "2026 – Present".
    period: "2026 – Present",
    location: "Remote",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    points: [
      "Built and launched client websites that generated 5000+ views and a reported 30% increase in leads after launch.",
      "Led discussions with business owners to define scope, set priorities, and refine deliverables using client feedback.",
    ],
    href: "https://zmwebdevs.vercel.app/",
  },
  {
    id: "ross-video",
    short: "Ross Video",
    commentary: "Duaibes plays it into Ross Video: language packs land in the Catena Go SDK over REST and gRPC.",
    org: "Ross Video",
    title: "Software Engineer Intern",
    team: "R&D Operations Group",
    period: "May 2026 – Aug 2026",
    location: "Ottawa, ON",
    stack: ["Go", "REST", "gRPC", "Protocol Buffers"],
    points: [
      "Added language-pack support to the Catena Go SDK, a distributed control system for broadcast devices, through 4 REST and 2 gRPC operations.",
      "Made Catena's REST and gRPC transport layers compliant with SMPTE ST 2138 by standardizing 17 Go status codes so errors are handled the same way across services.",
      "Hardened REST request parsing for empty, chunked, and unreadable bodies, and added 3 regression tests.",
    ],
  },
  {
    id: "carleton-ta",
    short: "Carleton TA",
    commentary: "Back at Carleton: Duaibes runs C++ tutorials for 70 students in COMP 2404.",
    org: "Carleton University",
    title: "Teaching Assistant",
    team: "COMP 2404",
    period: "Sep 2026 – Present",
    location: "Ottawa, ON",
    stack: ["C++"],
    points: [
      "Lead C++ tutorials for 70 students across 2 tutorial sections, hold office hours, and grade coursework.",
    ],
  },
];

/** A dot on the pitch: one real component of the project, placed by layer. */
export type Component = {
  label: string;
  /** keeper = foundation, defence = data & reliability, midfield = core logic, attack = interfaces. */
  line: "keeper" | "defence" | "midfield" | "attack";
  /** What it highlights in the card: "chip:<tech>", "bullet:<index>" or "tagline". */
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
  /** Qualitative "match rating" strip: résumé facts only, no invented scores. */
  rating: { label: string; value: string }[];
  /** The gold 16 dot: my part in it, in résumé terms. */
  role: string;
  lineup: Component[];
};

export const projects: Project[] = [
  {
    id: "terminal-ai",
    short: "Terminal AI",
    role: "Built it",
    lineup: [
      { label: "Python", line: "keeper", ref: "chip:Python" },
      { label: "SQLite", line: "defence", ref: "chip:SQLite" },
      { label: "Background jobs", line: "defence", ref: "bullet:1" },
      { label: "77 pytest tests", line: "defence", ref: "bullet:1" },
      { label: "macOS + Linux CI", line: "defence", ref: "bullet:1" },
      { label: "Groq API", line: "midfield", ref: "chip:Groq API" },
      { label: "Explain", line: "midfield", ref: "bullet:0" },
      { label: "Ranking", line: "midfield", ref: "bullet:0" },
      { label: "zsh plugin", line: "attack", ref: "chip:zsh" },
      { label: "CLI", line: "attack", ref: "tagline" },
    ],
    name: "AI Terminal Assistant",
    tagline: "A zsh plugin and CLI that explains commands and ranks autocomplete.",
    date: "Sep 2026",
    stack: ["Python", "zsh", "SQLite", "Groq API"],
    points: [
      "Uses Groq to explain commands and ranks inline autocomplete suggestions from 3 history sources.",
      "Stores command history in SQLite and moves Groq requests to background jobs, with 77 pytest tests in macOS and Linux CI.",
    ],
    href: "https://github.com/ZacharyDuaibes/ai-terminal-assistant",
    rating: [
      { label: "Focus", value: "Developer tooling" },
      { label: "Testing", value: "77 tests in CI" },
      { label: "Platforms", value: "macOS + Linux" },
    ],
  },
  {
    id: "stock-engine",
    short: "Stock Engine",
    role: "Building it",
    lineup: [
      { label: "Python", line: "keeper", ref: "chip:Python" },
      { label: "CSV import", line: "defence", ref: "bullet:0" },
      { label: "PostgreSQL", line: "defence", ref: "chip:PostgreSQL", planned: true },
      { label: "Redis", line: "defence", ref: "chip:Redis", planned: true },
      { label: "Docker", line: "defence", ref: "chip:Docker", planned: true },
      { label: "Weight ranking", line: "midfield", ref: "bullet:0" },
      { label: "Shock simulation", line: "midfield", ref: "bullet:1" },
      { label: "CLI", line: "attack", ref: "tagline" },
      { label: "FastAPI", line: "attack", ref: "chip:FastAPI", planned: true },
      { label: "Go/gRPC", line: "attack", ref: "chip:Go/gRPC", planned: true },
    ],
    name: "Stock Decision Engine",
    tagline: "A Python CLI for reasoning about portfolio weights and price shocks.",
    date: "In progress",
    stack: ["Python"],
    planned: ["FastAPI", "PostgreSQL", "Redis", "Docker", "Go/gRPC"],
    points: [
      "Imports CSV holdings, merges duplicate tickers, and ranks positions by portfolio weight.",
      "Simulates simultaneous price shocks, showing changes in position weights and each holding's contribution to portfolio gains or losses.",
    ],
    href: "https://github.com/ZacharyDuaibes/Stock-Decision-Engine",
    rating: [
      { label: "Stage", value: "In progress" },
      { label: "Focus", value: "Price-shock simulation" },
      { label: "Roadmap", value: "API + data services" },
    ],
  },
  {
    id: "polaris",
    short: "Polaris",
    role: "Built the fleet dashboard",
    lineup: [
      { label: "TypeScript", line: "keeper", ref: "chip:TypeScript" },
      { label: "MongoDB", line: "defence", ref: "chip:MongoDB" },
      { label: "Express.js", line: "defence", ref: "chip:Express.js" },
      { label: "Solana fees", line: "defence", ref: "bullet:0" },
      { label: "Routing", line: "midfield", ref: "bullet:0" },
      { label: "Charging nodes", line: "midfield", ref: "bullet:0" },
      { label: "4 APIs", line: "midfield", ref: "bullet:1" },
      { label: "React dashboard", line: "attack", ref: "chip:React" },
      { label: "150+ drones", line: "attack", ref: "bullet:1" },
      { label: "Live demo", line: "attack", ref: "tagline" },
    ],
    name: "Polaris",
    tagline: "Shared “AWS for drone fleets” infrastructure, pitched and demoed live.",
    date: "Mar 2026",
    stack: ["React", "TypeScript", "Express.js", "MongoDB"],
    points: [
      "Multi-company routing, a charging-node marketplace, and simulated Solana usage fees, tying the AeroPitch business case to a live product demo.",
      "Built a fleet dashboard with 4 API integrations, tracking 150+ drones.",
    ],
    // TODO: the résumé links the `fix/local-auth-sim-map` branch; confirm whether the repo root is the right target.
    href: "https://github.com/ZacharyDuaibes/Polaris",
    badge: "Top 3 · McGill AeroHacks",
    rating: [
      { label: "Result", value: "Top 3 · AeroHacks" },
      { label: "Scale", value: "150+ drones" },
      { label: "Integrations", value: "4 APIs" },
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

// Player-card stats, all taken from the résumé.
// TODO: the brief mentioned "4 internships/roles"; the résumé lists 3 internships and 5 roles, so the card shows those.
export const playerStats = [
  { label: "GPA", value: profile.education.gpa.split("/")[0] },
  { label: "Internships", value: String(internships) },
  { label: "Roles", value: String(experience.length) },
  { label: "AeroHacks", value: "Top 3" },
];

const current = experience.filter((role) => role.period.includes("Present"));

// "Next fixture" strip under the hero.
export const nextFixture = [
  ...[...current].reverse().map((role, i) => ({
    label: i === 0 ? "Now playing" : "Also on",
    value: `${role.title} · ${role.short}`,
    live: true,
  })),
  { label: "Next fixture", value: "Open to Summer 2027 internships", live: false },
  { label: "Home ground", value: profile.location, live: false },
];

export const sections = [
  { key: "about", label: "About" },
  { key: "season", label: "Experience" },
  { key: "highlights", label: "Projects" },
  { key: "squad", label: "Skills" },
  { key: "contact", label: "Contact" },
] as const;
