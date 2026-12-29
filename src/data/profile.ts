import type { IconName } from "@/components/Icons";

// ─────────────────────────────────────────────────────────────
//  EDIT ME — every word about you lives in this file.
//  Alex Doe is made up: replace everything with your own details.
//  The pictures are public/avatar.jpg, src/assets/ and src/app/*icon.png
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: "ALEX",
  lastName: "DOE",
  handle: "@yourhandle",
  role: "Web Developer",
  location: "Earth",
  timezone: "UTC",
  clockLabel: "UTC", // shown after the time in the nav
  available: true,
  email: "you@example.com",
  resume: "#",
  // how to say your name, shown on the ID card. "" hides it
  say: "",
  // the word that keeps changing in "{role} who builds …"
  builds: ["websites", "web apps", "tools", "APIs"],
  // the two scrolling bands under the hero
  bands: [
    ["Websites", "Web apps", "Design systems", "APIs", "Automation"],
    ["Plan it", "Build it", "Ship it", "Improve it"],
  ],
  idNumber: "DEV-0000-0001",
  clearance: "LEVEL 01 // BUILDER",
  tagline: "One or two sentences about what you do and who you do it for. Keep it short: this is the first thing people read.",
  about:
    "This is your story. Say how you got started, what you work on now, and what you care about when you build something. Three or four sentences are enough. The words light up one after another as people scroll, so it reads best as a single paragraph.",
  // shown in the About sidebar
  mode: "Plan → Build → Ship",
  // footer "Status" column
  statusNote: "Say what kind of work you are open to and how fast you usually reply.",
  stats: [
    { value: 2020, suffix: "", label: "started building" },
    { value: 12, suffix: "+", label: "projects shipped" },
    { value: 5, suffix: "+", label: "years of experience" },
    { value: 3, suffix: "", label: "focus areas" },
  ],
  // icon: github | linkedin | instagram | x | mail | discord | reddit | steam | spotify | resume
  // the first five also appear as the icon row in the hero
  socials: [
    { label: "GitHub", href: "https://github.com/", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
    { label: "X / Twitter", href: "https://x.com/", icon: "x" },
    { label: "Email", href: "mailto:you@example.com", icon: "mail" },
  ] as { label: string; href: string; icon: IconName }[],
};

export type Project = {
  title: string;
  year: string; // shown top-right on the card (used here for the project's status)
  kind: string;
  blurb: string;
  stack: string[];
  href: string;
  repo?: string;
  hue: number; // drives the generative cover art
};

export const projects: Project[] = [
  {
    title: "Northwind",
    year: "Active",
    kind: "Design & Development",
    blurb: "Example project. Say what it is, who it helps, and what you did. Two sentences fit the card best.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    href: "https://example.com",
    hue: 265,
  },
  {
    title: "Paperplane",
    year: "Building",
    kind: "Side Project",
    blurb: "Example project. The hue number below sets the colour of its cover art, which is drawn in code.",
    stack: ["React", "Node.js", "Redis"],
    href: "#", // "#" means no link
    hue: 200,
  },
  {
    title: "Lighthouse Keeper",
    year: "Active",
    kind: "Open Source",
    blurb: "Example project. Add a repo address and the card shows a source link next to the tags.",
    stack: ["Python", "Docker"],
    href: "https://example.com",
    repo: "https://github.com/",
    hue: 160,
  },
];

// every tool here has a logo ready. Delete what you don't use
export const stack: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["JS / TS", "Node.js", "Python", "HTML / CSS", "Discord.js", "Webhooks"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind", "GSAP"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "MySQL", "MariaDB", "SQLite", "Redis"],
  },
  {
    group: "Bots",
    items: ["Discord API", "Slash commands", "Verification", "UPI / Stripe", "n8n"],
  },
  {
    group: "Infra",
    items: ["Linux", "Docker", "Nginx", "Traefik", "Cloudflare", "Proxmox", "Pterodactyl", "Coolify", "Dokploy"],
  },
  {
    group: "Cloud",
    items: ["AWS", "Oracle Cloud", "GCP", "Hetzner", "DigitalOcean", "Vercel", "Netlify"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "VS Code", "Claude", "Figma", "Notion"],
  },
];

export const timeline = [
  { when: "2024 — Now", title: "What you do today", org: "Company or focus", text: "What you are responsible for, or what you are learning and building right now." },
  { when: "2022 — 2024", title: "Your previous step", org: "Company or project", text: "One or two sentences about the work and what came out of it." },
  { when: "2020", title: "Where it started", org: "School, hobby or first job", text: "The first thing you built, and why you kept going." },
];

/** Search engines, link previews and AI assistants */
export const seo = {
  // your address, without a slash at the end. "" uses the address Vercel gives the project
  url: "",
  fullName: "Alex Doe",
  username: "yourhandle",
  // other spellings and handles people may search for: shown on /about and tied to your name for search engines
  otherNames: [] as string[],
  // one or two sentences explaining those names. "" hides it
  nameNote: "",
  xHandle: "",
  title: "Alex Doe — Web Developer",
  // about 150 characters: this is the text under your name in search results
  description: "Alex Doe is a web developer who builds websites, web apps and tools.",
  keywords: ["Alex Doe", "web developer", "developer portfolio"],
  // e.g. { name: "India", code: "IN" }. null leaves it out
  country: null as { name: string; code: string } | null,
  // where you work. null leaves it out
  worksFor: null as { name: string; description: string; url?: string } | null,
  // what you founded, e.g. { name: "Northwind", url: "https://…", description: "…" }
  founded: [] as { name: string; description: string; url?: string }[],
  knowsAbout: ["Web development"],
  // the picture people see when your link is shared
  card: {
    alt: "Alex Doe — Web Developer",
    line: "websites, apps & tools",
    tags: ["Websites", "Web apps", "APIs"],
  },
  sourceCode: "https://github.com/KrArjan/Portfolio-V2",
};

/** Quick answers: shown on the page and sent to search engines as structured data */
export const faq: { q: string; a: string }[] = [
  { q: "Who is Alex Doe?", a: "Answer in one or two full sentences, with your name in them. Search engines and AI assistants quote this text." },
  { q: "What does Alex build?", a: "List the kinds of work you want to be hired for." },
  { q: "Is Alex available for projects?", a: "Say yes or no, what you are open to, and how fast you reply." },
  { q: "How can I contact Alex?", a: `Email ${profile.email} or use the form below.` },
];

/** What the "Ask me" terminal says about you. Everything else it knows comes from the lists above */
export const talk = {
  name: "Alex",
  // other names people may use for you, in lower case
  alsoCalled: ["doe"],
  // answer to "how do you say your name?". "" if there is nothing to explain
  pronounce: "",
  // follows "Email me at …"
  reach: "and I'll get back to you soon.",
  openTo: "websites, web apps and tools",
  skills: "I mostly write TypeScript and Python. Here is everything I work with.",
  journey: "I started building in 2020 and never really stopped. Replace this with your own story.",
  siteBuilt:
    "It runs on Next.js, React, GSAP and Lenis, and every sound is generated live in the browser. It's based on the open-source Portfolio-V2 template by Arjan Kumar (github.com/KrArjan/Portfolio-V2).",
  // your own questions: when someone uses one of the words, the terminal says the text
  answers: [
    { words: ["school", "college", "university", "degree", "education", "study", "studied"], text: "Replace this with where you studied, or delete it." },
  ] as { words: string[]; text: string }[],
  // extra words that mean one of your projects, e.g. { "Northwind": ["shop"] }
  projectWords: {} as Record<string, string[]>,
};
