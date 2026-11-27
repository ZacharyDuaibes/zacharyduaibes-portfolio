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
      "Automated document conversion using HTML processing in place of Word macros, cutting conversion time by 99%.",
      "Built self-updating Power BI dashboards using DAX, delivering automated reporting for 15+ employees.",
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
      "Built a full-stack Flask/React self-service platform for archiving and restoring 50+ KVM virtual machines that engineers use to reproduce customer issues.",
      "Automated on-demand VM storage offloading with Python, SFTP, and rsync, freeing up 20+ TB of storage.",
    ],
  },
  {
    id: "zmwebdevs",
    short: "ZMWebdevs",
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
    org: "Ross Video",
    title: "Software Engineer Intern",
    team: "R&D Operations Group",
    period: "May 2026 – Aug 2026",
    location: "Ottawa, ON",
    stack: ["Go", "REST", "gRPC", "Protocol Buffers"],
    points: [
      "Added language-pack support to the Catena Go SDK, a distributed control system for broadcast devices, through 4 REST and 2 gRPC operations.",
      "Made Catena's REST and gRPC transport layers compliant with SMPTE ST 2138 by standardizing 17 Go status codes so errors are handled the same way across services.",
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
      "Lead C++ tutorials for 70 students across 2 tutorial sections, hold office hours, and grade coursework.",
    ],
  },
];

/** A dot on the pitch: one tech or component of the project. */
export type Dot = { label: string; planned?: boolean };

export type Project = {
  id: string;
  /** Short tab label; never truncated. */
  short: string;
  name: string;
  /** One line. */
  tagline: string;
  date: string;
  /** Used by the Skills "Seen at" hover cards. */
  stack: string[];
  planned?: string[];
  /** Two short bullets (about 15 words max), worded from the résumé. */
  points: string[];
  href: string;
  /** Status tag shown next to the title. */
  badge?: string;
  /** The gold dot: what the project is built around. */
  core: string;
  /** Up to five more dots around the core. */
  dots: Dot[];
};

export const projects: Project[] = [
  {
    id: "terminal-ai",
    short: "Terminal AI",
    name: "AI Terminal Assistant",
    tagline: "A zsh plugin and CLI that explains commands and ranks autocomplete.",
    date: "Sep 2026",
    stack: ["Python", "zsh", "SQLite", "Groq API"],
    points: [
      "Groq explains commands; suggestions are ranked from 3 history sources.",
      "SQLite history, background jobs, and 77 pytest tests in macOS + Linux CI.",
    ],
    href: "https://github.com/ZacharyDuaibes/ai-terminal-assistant",
    core: "Python CLI",
    dots: [{ label: "zsh plugin" }, { label: "Groq API" }, { label: "SQLite" }, { label: "Background jobs" }, { label: "pytest CI" }],
  },
  {
    id: "stock-engine",
    short: "Stock Engine",
    name: "Stock Decision Engine",
    tagline: "A Python CLI for reasoning about portfolio weights and price shocks.",
    date: "In progress",
    stack: ["Python"],
    planned: ["FastAPI", "PostgreSQL", "Redis", "Docker", "Go/gRPC"],
    points: [
      "Imports CSV holdings, merges duplicate tickers, and ranks positions by weight.",
      "Simulates simultaneous price shocks and each holding's contribution to gains or losses.",
    ],
    href: "https://github.com/ZacharyDuaibes/Stock-Decision-Engine",
    badge: "In progress",
    core: "Python CLI",
    dots: [
      { label: "FastAPI", planned: true },
      { label: "PostgreSQL", planned: true },
      { label: "Redis", planned: true },
      { label: "Docker", planned: true },
      { label: "Go/gRPC", planned: true },
    ],
  },
  {
    id: "polaris",
    short: "Polaris",
    name: "Polaris",
    tagline: "Shared “AWS for drone fleets” infrastructure, pitched and demoed live.",
    date: "Mar 2026",
    stack: ["React", "TypeScript", "Express.js", "MongoDB"],
    points: [
      "Multi-company routing, a charging-node marketplace, and simulated Solana usage fees.",
      "A fleet dashboard with 4 API integrations, tracking 150+ drones.",
    ],
    // TODO: the résumé links the `fix/local-auth-sim-map` branch; confirm whether the repo root is the right target.
    href: "https://github.com/ZacharyDuaibes/Polaris",
    badge: "Top 3 · McGill AeroHacks",
    core: "Fleet dashboard",
    dots: [{ label: "React" }, { label: "TypeScript" }, { label: "Express.js" }, { label: "MongoDB" }, { label: "Solana fees" }],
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
  { label: "Internships", value: String(internships) },
  { label: "Roles", value: String(experience.length) },
  { label: "AeroHacks", value: "Top 3" },
];

export const sections = [
  { key: "about", label: "About" },
  { key: "season", label: "Experience" },
  { key: "highlights", label: "Projects" },
  { key: "squad", label: "Skills" },
  { key: "contact", label: "Contact" },
] as const;
