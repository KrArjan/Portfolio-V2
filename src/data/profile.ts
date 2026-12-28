import type { IconName } from "@/components/Icons";

// ─────────────────────────────────────────────────────────────
//  EDIT ME — everything on the site is driven from this file.
//  Content copied from krarjan.dev
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: "ARJAN",
  lastName: "KUMAR",
  handle: "@KrArjan",
  role: "Student Developer",
  location: "India",
  timezone: "Asia/Kolkata",
  available: true,
  email: "krarjanwork@gmail.com",
  resume: "#",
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
    { label: "Email", href: "mailto:krarjanwork@gmail.com", icon: "mail" },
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
