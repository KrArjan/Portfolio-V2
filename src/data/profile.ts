import type { IconName } from "@/components/Icons";

// ─────────────────────────────────────────────────────────────
//  EDIT ME — everything on the site is driven from this file.
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: "ARJAN",
  lastName: "KUMAR",
  handle: "@KrArjan",
  role: "Full-Stack Developer",
  location: "India",
  timezone: "Asia/Kolkata",
  available: true,
  email: "hello@example.com",
  resume: "#",
  idNumber: "DEV-2K27-0001",
  clearance: "LEVEL 05 // ROOT",
  tagline:
    "I build fast, physical-feeling interfaces and the systems underneath them.",
  about:
    "I'm a developer who treats the browser like an instrument. I care about the millisecond between a click and a response, about motion that explains instead of decorates, and about backends that don't wake anyone up at 3am. I ship products end to end — from database schema to the last easing curve.",
  stats: [
    { value: 3, suffix: "+", label: "years shipping" },
    { value: 24, suffix: "", label: "projects deployed" },
    { value: 12, suffix: "k", label: "commits pushed" },
    { value: 99, suffix: "%", label: "coffee uptime" },
  ],
  // icon: github | linkedin | instagram | x | mail | resume
  socials: [
    { label: "GitHub", href: "https://github.com/", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
    { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
    { label: "X / Twitter", href: "https://x.com/", icon: "x" },
    { label: "Resume", href: "#", icon: "resume" },
  ] as { label: string; href: string; icon: IconName }[],
};

export type Project = {
  title: string;
  year: string;
  kind: string;
  blurb: string;
  stack: string[];
  href: string;
  repo?: string;
  hue: number; // drives the generative cover art
};

export const projects: Project[] = [
  {
    title: "Pulse",
    year: "2026",
    kind: "Realtime analytics",
    blurb:
      "Live event pipeline and dashboard that streams 40k events/sec to the browser over WebSockets with zero jank.",
    stack: ["Next.js", "Go", "ClickHouse", "WebSockets"],
    href: "#",
    repo: "#",
    hue: 18,
  },
  {
    title: "Nightshift",
    year: "2026",
    kind: "AI workspace",
    blurb:
      "An agent-powered notes app that turns meetings into tasks, with offline-first sync and a command palette for everything.",
    stack: ["React", "tRPC", "Postgres", "LLMs"],
    href: "#",
    repo: "#",
    hue: 265,
  },
  {
    title: "Fieldwork",
    year: "2025",
    kind: "Generative tool",
    blurb:
      "A browser synth for generative visuals — shader nodes, MIDI input, and exports straight to video.",
    stack: ["WebGL", "GLSL", "Web Audio", "TypeScript"],
    href: "#",
    repo: "#",
    hue: 160,
  },
  {
    title: "Ledgerline",
    year: "2025",
    kind: "Fintech platform",
    blurb:
      "Multi-tenant invoicing with double-entry ledger, role-based access and an audit trail you can actually read.",
    stack: ["Node.js", "Prisma", "Redis", "Stripe"],
    href: "#",
    repo: "#",
    hue: 200,
  },
  {
    title: "Orbit CLI",
    year: "2024",
    kind: "Developer tooling",
    blurb:
      "A zero-config deploy CLI with live log tailing, preview environments and a tiny TUI that people actually enjoy.",
    stack: ["Rust", "Docker", "GitHub Actions"],
    href: "#",
    repo: "#",
    hue: 45,
  },
];

export const stack: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["TypeScript", "React", "Next.js", "GSAP", "Three.js", "Tailwind"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Go", "Python", "GraphQL", "tRPC", "REST"],
  },
  {
    group: "Data",
    items: ["Postgres", "Redis", "MongoDB", "Prisma", "ClickHouse"],
  },
  {
    group: "Ops",
    items: ["Docker", "AWS", "Vercel", "CI/CD", "Linux", "Git"],
  },
];

export const timeline = [
  {
    when: "2025 — Now",
    title: "Software Engineer",
    org: "Company One",
    text: "Own the realtime platform end to end. Cut p95 latency by 62% and rebuilt the design system the whole product now runs on.",
  },
  {
    when: "2024 — 2025",
    title: "Frontend Developer",
    org: "Studio Two",
    text: "Built award-chasing marketing sites and interactive campaigns with WebGL, GSAP and a lot of stubbornness.",
  },
  {
    when: "2023 — 2024",
    title: "Freelance Developer",
    org: "Independent",
    text: "Shipped 10+ products for startups — MVPs, dashboards, e-commerce — from first commit to production.",
  },
  {
    when: "2022",
    title: "Hello, World",
    org: "Where it started",
    text: "Wrote my first line of code, broke production on a side project, and never looked back.",
  },
];
