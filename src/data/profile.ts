import type { IconName } from "@/components/Icons";

// ─────────────────────────────────────────────────────────────
//  EDIT ME — every word about you lives in this file.
//  The pictures are public/avatar.jpg, src/assets/ and src/app/*icon.png
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: "ARJAN",
  lastName: "KUMAR",
  handle: "@KrArjan",
  role: "Student Developer",
  location: "India",
  timezone: "Asia/Kolkata",
  clockLabel: "IST", // shown after the time in the nav
  available: true,
  email: "hello@krarjan.dev",
  resume: "#",
  // how to say the handle, shown on the ID card. "" hides it
  say: "Ar-jan",
  // the word that keeps changing in "{role} who builds …"
  builds: ["bots", "web tools", "automation", "systems", "backends"],
  // the two scrolling bands under the hero
  bands: [
    ["Discord bots", "Automation", "Web tools", "Backend systems", "Cloud infra"],
    ["Build it", "Deploy it", "Automate it", "Make it useful"],
  ],
  idNumber: "DEV-2021-0001",
  clearance: "LEVEL 04 // BUILDER",
  tagline:
    "I'm a student developer working on bots, web tools, automation systems, and technical projects. I enjoy building things that are useful, organized, and actually solve problems.",
  about:
    "I've been building since 2021. I started with Minecraft servers, Discord communities and bots, which taught me how real digital systems work from the ground up. Over time I moved into code: bots, automation, technical tools and backend-focused systems. Now I'm focused on growing as a developer by building practical projects, learning through real work, and making things that are actually useful.",
  // shown in the About sidebar
  mode: "Build → Deploy → Automate",
  // footer "Status" column
  statusNote: "Open to coding projects, technical builds and creative ideas. Email ~24h · Discord DM ~1–2h.",
  stats: [
    { value: 2021, suffix: "", label: "started building" },
    { value: 10, suffix: "+", label: "projects worked on" },
    { value: 4, suffix: "+", label: "years of experience" },
    { value: 5, suffix: "", label: "focus areas" },
  ],
  // icon: github | linkedin | instagram | x | mail | discord | reddit | steam | spotify | resume
  // the first five also appear as the icon row in the hero
  socials: [
    { label: "GitHub", href: "https://github.com/KrArjan", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/krarjan/", icon: "linkedin" },
    { label: "Discord", href: "https://discord.com/users/606851356854321171", icon: "discord" },
    { label: "X / Twitter", href: "https://x.com/KrArjan_", icon: "x" },
    { label: "Email", href: "mailto:hello@krarjan.dev", icon: "mail" },
    { label: "Reddit", href: "https://www.reddit.com/user/KrArjan/", icon: "reddit" },
    { label: "Steam", href: "https://steamcommunity.com/profiles/76561198745124911/", icon: "steam" },
    { label: "Spotify", href: "https://open.spotify.com/user/31vuk6tjaeinwviunn4idpr74pza", icon: "spotify" },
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
    title: "NullByte",
    year: "Active",
    kind: "Founder & Developer",
    blurb:
      "A software studio developing custom Discord bots, automated server architectures, web platforms, and client-tailored technical systems.",
    stack: ["Node.js", "Discord API", "Automation", "Systems"],
    href: "#",
    hue: 265,
  },
  {
    title: "DynoXium",
    year: "Building",
    kind: "Infrastructure & Ops",
    blurb:
      "A cloud hosting provider for Minecraft servers, VPS, application and bot hosting (Discord, Telegram, WhatsApp) through one integrated management panel.",
    stack: ["Cloud hosting", "Minecraft", "VPS", "Docker", "Linux"],
    href: "https://www.dynoxium.com/",
    hue: 200,
  },
  {
    title: "SkyCastle",
    year: "Active",
    kind: "Manager",
    blurb:
      "A free Discord bot and application hosting platform. I oversee server nodes, uptime and system operations so developers can keep their bots online.",
    stack: ["Hosting", "Discord bots", "Apps", "Infra", "Sysadmin"],
    href: "https://skycastle.us",
    hue: 160,
  },
  {
    title: "UPI Payment Bot",
    year: "Building",
    kind: "Lead Developer",
    blurb:
      "An automated Discord payment workflow: instant UPI QR-code transactions, real-time receipt verification, dynamic role granting and billing audits.",
    stack: ["Node.js", "UPI gateway", "REST API", "Automation"],
    href: "#",
    hue: 45,
  },
  {
    title: "GamerzYash",
    year: "Resigned",
    kind: "Community Manager",
    blurb:
      "Community server for the GamerzYash YouTube channel. Managed moderation, events, server infrastructure and platform operations.",
    stack: ["Community", "Minecraft", "Social media"],
    href: "#",
    hue: 18,
  },
];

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
  {
    when: "2024 — Now",
    title: "Full-Stack & AI Systems",
    org: "Current focus",
    text: "Exploring full-stack development, automation systems, APIs, AI-assisted tools and more practical, software-focused building.",
  },
  {
    when: "2023 — Now",
    title: "VPS & Cloud Engineering",
    org: "Infrastructure",
    text: "Hands-on deployment, hosting tools, Linux-based systems, reverse proxy setups and service management.",
  },
  {
    when: "2021 — 2023",
    title: "Community Leadership",
    org: "Discord communities",
    text: "Ran Discord communities through support systems, permissions, role setup, structure and technical organisation.",
  },
  {
    when: "2021",
    title: "Where it started",
    org: "Minecraft & Discord",
    text: "Started with Minecraft servers and Discord communities. Working on permissions, setup and structure gave me my first real interest in how systems work.",
  },
];

/** Search engines, link previews and AI assistants */
export const seo = {
  // your address, without a slash at the end. "" uses the address Vercel gives the project
  url: "https://www.krarjan.dev",
  fullName: "Arjan Kumar",
  username: "KrArjan",
  otherNames: ["Arjan Kr", "KrArjan"],
  xHandle: "@KrArjan_",
  title: "Arjan Kumar (KrArjan) — Student Developer · Discord Bots, Automation & Backend",
  description:
    "Arjan Kumar (KrArjan) is a student developer from India building Discord bots, automation systems, web tools and backend infrastructure since 2021 — founder of NullByte, building DynoXium cloud hosting.",
  keywords: [
    "Arjan Kumar",
    "Arjan Kr",
    "KrArjan",
    "student developer",
    "developer portfolio",
    "Discord bot developer",
    "Discord.js",
    "Node.js developer",
    "automation",
    "backend developer",
    "web tools",
    "cloud hosting",
    "Minecraft server hosting",
    "NullByte",
    "DynoXium",
    "SkyCastle",
    "India",
  ],
  country: { name: "India", code: "IN" },
  // where you work or what you founded. null leaves it out
  worksFor: { name: "NullByte", description: projects[0].blurb } as { name: string; description: string } | null,
  knowsAbout: ["Discord bot development", "Automation systems", "Backend development", "Cloud hosting", "Linux server administration"],
  // the picture people see when your link is shared
  card: {
    alt: "Arjan Kumar (KrArjan) — Student Developer building Discord bots, automation and backend systems",
    line: "bots, tools & systems",
    tags: ["Discord bots", "Automation", "Web tools", "Backend", "Cloud infra"],
  },
  sourceCode: "https://github.com/KrArjan/Portfolio-V2",
};

/** Quick answers: shown on the page and sent to search engines as structured data */
export const faq: { q: string; a: string }[] = [
  {
    q: "Who is Arjan Kumar?",
    a: "Arjan Kumar, also known as Arjan Kr or KrArjan, is a student developer from India. He has been building since 2021 — Discord bots, automation systems, web tools and backend-focused projects — and is the founder of the NullByte software studio.",
  },
  {
    q: "How do you say KrArjan?",
    a: "Just say \u201cAr-jan\u201d. KrArjan is the handle he uses online; the Kr isn\u2019t spoken.",
  },
  {
    q: "What does Arjan build?",
    a: "Custom Discord bots and community systems, automation workflows, web tools and dashboards, payment automation (UPI) and hosting infrastructure. Current projects include NullByte, the DynoXium cloud hosting platform and SkyCastle bot hosting.",
  },
  {
    q: "What is Arjan's tech stack?",
    a: `JavaScript/TypeScript, Node.js, Python and Discord.js; PostgreSQL, MySQL, MariaDB, SQLite and Redis for data; Linux, Docker, Nginx, Traefik, Cloudflare and Pterodactyl for infrastructure, deployed on clouds like AWS, Oracle Cloud and Hetzner.`,
  },
  {
    q: "Is Arjan available for projects?",
    a: "Yes. He is open to coding projects, technical builds, bots and automation work, and collaborations. Email usually gets a reply within about 24 hours; Discord DMs within 1–2 hours.",
  },
  {
    q: "How can I contact Arjan?",
    a: `Email ${profile.email}, message him on Discord, or connect on LinkedIn or GitHub (KrArjan). All links are in the contact section of this site.`,
  },
];

/** What the "Ask me" terminal says about you. Everything else it knows comes from the lists above */
export const talk = {
  name: "Arjan",
  // other names people may use for you, in lower case
  alsoCalled: ["krarjan"],
  // answer to "how do you say your name?". "" if there is nothing to explain
  pronounce: "Just say Ar-jan. KrArjan is my handle online; the Kr isn't spoken.",
  reach: "(I reply in about 24 hours) or DM me on Discord, which is faster at 1 to 2 hours.",
  openTo: "coding projects, technical builds and creative ideas",
  skills: "I mostly write JavaScript, TypeScript and Python, and I'm at home on Linux servers: bots, backends and the infrastructure under them.",
  journey:
    "I started in 2021 with Minecraft servers and Discord communities, and that's what got me interested in how systems work. From there I moved into bots, automation and backend work. Right now I'm on full-stack & AI systems.",
  siteBuilt:
    "I built it with Next.js, React, GSAP and Lenis. Every sound is generated live in your browser, so there isn't a single audio file. The code is public on my GitHub, in the Portfolio-V2 repo.",
  // your own questions: when someone uses one of the words, the terminal says the text
  answers: [
  ] as { words: string[]; text: string }[],
  // extra words that mean one of your projects
  projectWords: { "UPI Payment Bot": ["upi", "payment", "payments"] } as Record<string, string[]>,
};
