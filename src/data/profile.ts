import type { IconName } from "@/components/Icons";

// ─────────────────────────────────────────────────────────────
//  EDIT ME — every word about you lives in this file.
//  The pictures are public/avatar.jpg, src/assets/ and src/app/*icon.png
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: "ARJAN",
  lastName: "KUMAR",
  handle: "@KrArjan",
  role: "Developer & Founder",
  location: "India",
  timezone: "Asia/Kolkata",
  clockLabel: "IST", // shown after the time in the nav
  available: true,
  email: "hello@krarjan.dev",
  resume: "#",
  // how to say the handle, shown on the ID card. "" hides it
  say: "Ar-jan",
  // the word that keeps changing in "{role} who builds …"
  builds: ["websites", "bots", "automation", "web apps", "hosting"],
  // the two scrolling bands under the hero
  bands: [
    ["Websites", "Discord bots", "Automation", "AI tools", "Cloud hosting"],
    ["Plan it", "Build it", "Ship it", "Scale it"],
  ],
  idNumber: "DEV-2021-0001",
  clearance: "LEVEL 04 // BUILDER",
  tagline:
    "I'm the founder of Marvique Studios and DynoXium. I build AI-first: I plan it, direct the AI, then test and ship it. Got a project? Let's make it.",
  about:
    "I've been building since 2021. It started with Minecraft servers and Discord communities, then moved into bots, websites, automation and the servers they run on. I build AI-first: I plan how a system should work, direct the AI that writes most of the code, then test it, fix it and ship it. Today I run Marvique Studios, where I take on projects for other people, and DynoXium, my cloud hosting platform. I'm also getting into LLMs and machine learning.",
  // shown in the About sidebar
  mode: "Plan → Build → Ship",
  // footer "Status" column
  statusNote: "Open to commissions through Marvique Studios, freelance work, jobs and internships. Email ~24h · Discord DM ~1–2h.",
  stats: [
    { value: 2021, suffix: "", label: "started building" },
    { value: 10, suffix: "+", label: "projects worked on" },
    { value: 5, suffix: "+", label: "years of experience" },
    { value: 2, suffix: "", label: "ventures founded" },
  ],
  // icon: github | linkedin | instagram | x | mail | discord | reddit | steam | spotify | resume
  // the first five also appear as the icon row in the hero
  socials: [
    { label: "GitHub", href: "https://github.com/KrArjan", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/krarjan/", icon: "linkedin" },
    { label: "Discord", href: "https://discord.com/users/606851356854321171", icon: "discord" },
    { label: "X / Twitter", href: "https://x.com/KrArjan_", icon: "x" },
    { label: "Email", href: "mailto:hello@krarjan.dev", icon: "mail" },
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
    title: "Marvique Studios",
    year: "Active",
    kind: "Founder & Developer",
    blurb:
      "A development agency for websites, full-stack web apps, Discord bots, automation, AI tools and server setup. Bring a project, and I'll be the one working on it.",
    stack: ["Full-stack apps", "Discord bots", "Automation", "AI", "Hosting"],
    href: "https://marviquestudios.app",
    hue: 265,
  },
  {
    title: "DynoXium",
    year: "Scaling",
    kind: "Founder & CTO",
    blurb:
      "Every kind of hosting in one place: Minecraft servers, VPS, websites and Discord bots, all from one easy dashboard. I'm gradually turning it into free, reliable hosting for everyone.",
    stack: ["Cloud hosting", "Minecraft", "VPS", "Docker", "Linux"],
    href: "https://www.dynoxium.com/",
    hue: 200,
  },
  {
    title: "SkyCastle",
    year: "Active",
    kind: "Manager & Developer",
    blurb:
      "Free hosting for Minecraft servers, Node.js and Python apps. I help manage the platform and build for it, including its open-source Docker images.",
    stack: ["Hosting", "Minecraft", "Node.js", "Python", "Docker"],
    href: "https://skycastle.us",
    repo: "https://github.com/KrArjan/SkyCastle-DockerImages",
    hue: 160,
  },
  {
    title: "Portfolio V2",
    year: "Active",
    kind: "Creator",
    blurb:
      "The site you're looking at, free and open source. An animated portfolio template where every sound is generated live and one file holds all your details.",
    stack: ["Next.js", "React", "TypeScript", "GSAP"],
    href: "https://github.com/KrArjan/Portfolio-V2",
    repo: "https://github.com/KrArjan/Portfolio-V2",
    hue: 45,
  },
];

export const stack: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["JS / TS", "Node.js", "Python", "HTML / CSS"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind", "GSAP"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "MySQL", "SQLite", "Redis"],
  },
  {
    group: "Bots",
    items: ["Discord.js", "Discord API", "UPI / Stripe"],
  },
  {
    group: "Infra",
    items: ["Linux", "Docker", "Nginx", "Traefik", "Cloudflare", "Proxmox", "Pterodactyl", "Coolify"],
  },
  {
    group: "Cloud",
    items: ["AWS", "Oracle Cloud", "GCP", "Hetzner", "DigitalOcean", "Vercel"],
  },
  {
    group: "AI / Tools",
    items: ["Claude", "ChatGPT", "Gemini", "Antigravity", "Git", "GitHub", "VS Code"],
  },
];

export const timeline = [
  {
    when: "Now",
    title: "Founder",
    org: "Marvique Studios & DynoXium",
    text: "NullByte, where I learned to build apps and bots and did my first small paid jobs, has become Marvique Studios. Alongside it I run DynoXium, which I started to make hosting affordable, reliable and easy to use, and I'm now moving it towards being free for everyone.",
  },
  {
    when: "2024 — Now",
    title: "Full-Stack & AI Systems",
    org: "Current focus",
    text: "Building full-stack apps, automation and APIs the AI-first way, and getting into LLMs and machine learning.",
  },
  {
    when: "2023 — Now",
    title: "VPS & Cloud Engineering",
    org: "Infrastructure",
    text: "Hands-on deployment, hosting tools, Linux-based systems, reverse proxy setups and service management.",
  },
  {
    when: "2021 — 2024",
    title: "Community Manager",
    org: "GamerzYash",
    text: "Looked after moderation, events and servers for the community of the GamerzYash YouTube channel.",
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
  // other spellings and handles people may search for: shown on /about and tied to your name for search engines
  otherNames: ["Kumar Arjan", "KrArjan", "Kr Arjan", "Arjan Kr"],
  // one or two sentences explaining those names. "" hides it
  nameNote:
    "Arjan Kumar is the name he goes by. Kr is short for Kumar, so Kumar Arjan, Kr Arjan and Arjan Kr are all the same person, and KrArjan is the handle he uses online.",
  xHandle: "@KrArjan_",
  title: "Arjan Kumar (KrArjan) — Developer & Founder from India",
  description:
    "Arjan Kumar (Kumar Arjan, Kr Arjan, KrArjan) is a developer from India and founder of Marvique Studios and DynoXium: websites, Discord bots, AI and hosting.",
  keywords: [
    "Arjan Kumar",
    "Kumar Arjan",
    "Kr Arjan",
    "Arjan Kr",
    "KrArjan",
    "developer and founder",
    "AI-first developer",
    "developer portfolio",
    "Discord bot developer",
    "Discord.js",
    "Node.js developer",
    "automation",
    "backend developer",
    "web tools",
    "cloud hosting",
    "Minecraft server hosting",
    "Marvique Studios",
    "DynoXium",
    "SkyCastle",
    "India",
  ],
  country: { name: "India", code: "IN" },
  // where you work. null leaves it out
  worksFor: null as { name: string; description: string; url?: string } | null,
  // what you founded
  founded: [
    { name: "Marvique Studios", url: "https://marviquestudios.app", description: "A development agency for websites, full-stack web apps, Discord bots, automation, AI tools and server setup." },
    { name: "DynoXium", url: "https://www.dynoxium.com/", description: "A cloud hosting platform for Minecraft servers, VPS, websites and Discord bots." },
  ] as { name: string; description: string; url?: string }[],
  knowsAbout: ["Web development", "AI-assisted development", "Discord bot development", "Automation systems", "Backend development", "Cloud hosting", "Linux server administration"],
  // the picture people see when your link is shared
  card: {
    alt: "Arjan Kumar (KrArjan) — Developer & Founder building websites, Discord bots and automation",
    line: "sites & bots",
    tags: ["Websites", "Discord bots", "Automation", "AI tools", "Hosting"],
  },
  sourceCode: "https://github.com/KrArjan/Portfolio-V2",
};

/** Quick answers: shown on the page and sent to search engines as structured data */
export const faq: { q: string; a: string }[] = [
  {
    q: "Who is Arjan Kumar?",
    a: "Arjan Kumar, also known as Kumar Arjan, Kr Arjan or KrArjan, is a developer from India who has been building since 2021. He is the founder of Marvique Studios, a development agency, and DynoXium, a cloud hosting platform.",
  },
  {
    q: "Are Kumar Arjan, Kr Arjan and KrArjan the same person?",
    a: "Yes, they are all Arjan Kumar. Kr is short for Kumar, some people write the name the other way round as Kumar Arjan, and KrArjan is his handle on GitHub and LinkedIn.",
  },
  {
    q: "How do you say KrArjan?",
    a: "Just say \u201cAr-jan\u201d. KrArjan is the handle he uses online; the Kr is short for Kumar and isn\u2019t spoken.",
  },
  {
    q: "What does Arjan Kumar build?",
    a: "Websites, full-stack web apps, Discord bots, automation, AI tools and hosting. Current projects are Marvique Studios, the DynoXium cloud hosting platform and SkyCastle free hosting.",
  },
  {
    q: "Does Arjan Kumar use AI to code?",
    a: "Yes, openly. He plans how the system should work, directs AI tools like Claude to write most of the code, then tests, fixes and ships it.",
  },
  {
    q: "What is Arjan Kumar's tech stack?",
    a: `JavaScript/TypeScript, Node.js, Python, React, Next.js and Discord.js, built with AI tools like Claude; PostgreSQL, MySQL, SQLite and Redis for data; Linux, Docker, Nginx, Traefik, Cloudflare and Pterodactyl for infrastructure, deployed on clouds like AWS, Oracle Cloud and Hetzner.`,
  },
  {
    q: "Can I hire Arjan Kumar?",
    a: "Yes. You can commission a project through Marvique Studios and he will work on it himself, or hire him directly for freelance work, a job or an internship. Email usually gets a reply within about 24 hours; Discord DMs within 1–2 hours.",
  },
  {
    q: "How can I contact Arjan Kumar?",
    a: `Email ${profile.email}, message him on Discord, or connect on LinkedIn or GitHub (KrArjan). All links are in the contact section of this site.`,
  },
];

/** What the "Ask me" terminal says about you. Everything else it knows comes from the lists above */
export const talk = {
  name: "Arjan",
  // other names people may use for you, in lower case
  alsoCalled: ["krarjan", "kumar", "arjan kumar", "kumar arjan", "kr arjan", "arjan kr"],
  // answer to "how do you say your name?". "" if there is nothing to explain
  pronounce: "Just say Ar-jan. KrArjan is my handle online; the Kr is short for Kumar and isn't spoken.",
  reach: "(I reply in about 24 hours) or DM me on Discord, which is faster at 1 to 2 hours.",
  openTo: "commissions through Marvique Studios, freelance work, jobs and internships",
  skills:
    "I build AI-first with JavaScript, TypeScript and Python, and I run my own Linux servers. I understand how the pieces fit, and AI writes most of the code.",
  journey:
    "I started in 2021 with Minecraft servers and Discord communities, and that's what got me interested in how systems work. Then came bots, websites and automation under the name NullByte, which is now Marvique Studios. I also founded DynoXium, and I'm getting into LLMs and machine learning.",
  siteBuilt:
    "I built it AI-first, with Claude, using Next.js, React, GSAP and Lenis. Every sound is generated live in your browser, so there isn't a single audio file. The code is public on my GitHub, in the Portfolio-V2 repo.",
  // your own questions: when someone uses one of the words, the terminal says the text
  answers: [
    {
      words: ["full name", "real name", "other names", "other name", "same person", "nickname", "also known as", "aka", "are you arjan", "are you kumar", "are you kr arjan", "are you krarjan"],
      text: "I'm Arjan Kumar. Kr is short for Kumar, so Kumar Arjan, Kr Arjan and KrArjan are all me.",
    },
    {
      words: ["school", "college", "university", "polytechnic", "degree", "diploma", "education", "educated", "qualification", "qualifications", "study", "studying", "studied", "student"],
      text: "I'm a first-year student, doing a Diploma in Computer Science and Engineering, and I build real projects alongside it.",
    },
    { words: ["hometown", "home town", "native place"], text: "I'm from India, and I work online with people anywhere." },
    {
      words: ["ai", "llm", "llms", "machine learning", "artificial intelligence", "vibe code", "vibe coding", "vibe coder"],
      text: "Yes, I build AI-first. I plan how the system should work, direct the AI that writes most of the code, then test it, fix it and ship it. I'm also getting into LLMs and machine learning.",
    },
    { words: ["nullbyte", "null byte"], text: "NullByte was my own project, where I learned to build apps and bots and did some small paid jobs. It's now Marvique Studios." },
  ] as { words: string[]; text: string }[],
  // extra words that mean one of your projects
  projectWords: { "Marvique Studios": ["marvique", "agency"] } as Record<string, string[]>,
};
