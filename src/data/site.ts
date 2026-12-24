import { profile, projects, stack, timeline } from "./profile";

/**
 * Canonical address of the site. Set NEXT_PUBLIC_SITE_URL in Vercel when you
 * move to a custom domain (e.g. https://krarjan.dev) and every canonical URL,
 * sitemap entry, social card and structured-data URL follows.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-v2-beta-beige.vercel.app").replace(/\/$/, "");

export const FULL_NAME = "Arjan Kumar";
export const ALT_NAMES = ["Arjan Kr", "KrArjan"];

export const SITE_TITLE = `${FULL_NAME} (KrArjan) — Student Developer · Discord Bots, Automation & Backend`;
export const SITE_DESCRIPTION =
  "Arjan Kumar (KrArjan) is a student developer from India building Discord bots, automation systems, web tools and backend infrastructure since 2021 — founder of NullByte, building DynoXium cloud hosting.";

export const KEYWORDS = [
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
];

/** Answer-first Q&A: shown on the page (FAQ section) and mirrored in FAQPage structured data. */
export const FAQ: { q: string; a: string }[] = [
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

const sameAs = profile.socials.map((s) => s.href).filter((h) => h.startsWith("http"));

/** One @graph describing the person, the site, the page, the work and the FAQ. */
export function structuredData() {
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: FULL_NAME,
    alternateName: ALT_NAMES,
    givenName: "Arjan",
    familyName: "Kumar",
    jobTitle: profile.role,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}/arjan.jpg`,
    email: `mailto:${profile.email}`,
    nationality: { "@type": "Country", name: "India" },
    homeLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "IN" } },
    sameAs,
    knowsAbout: [...new Set(stack.flatMap((g) => g.items))].concat([
      "Discord bot development",
      "Automation systems",
      "Backend development",
      "Cloud hosting",
      "Linux server administration",
    ]),
    worksFor: { "@type": "Organization", name: "NullByte", description: projects[0]?.blurb },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${FULL_NAME} — Portfolio`,
        alternateName: ALT_NAMES,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: SITE_TITLE,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        about: { "@id": `${SITE_URL}/#person` },
        dateModified: new Date().toISOString(),
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#work`,
        name: "Selected work",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.title,
            description: p.blurb,
            keywords: p.stack.join(", "),
            creativeWorkStatus: p.year,
            ...(p.href.startsWith("http") ? { url: p.href } : {}),
            creator: { "@id": `${SITE_URL}/#person` },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/** Plain-text profile for AI assistants (served at /llms.txt). */
export function llmsText() {
  const lines = [
    `# ${FULL_NAME} (${ALT_NAMES.join(", ")})`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `- Role: ${profile.role}`,
    `- Location: ${profile.location} (${profile.timezone})`,
    `- Website: ${SITE_URL}`,
    `- Email: ${profile.email}`,
    `- Status: ${profile.available ? "available for projects" : "not taking projects"}`,
    "",
    "## About",
    "",
    profile.about,
    "",
    "## Projects",
    "",
    ...projects.map((p) => `- **${p.title}** (${p.kind}, ${p.year})${p.href.startsWith("http") ? ` — ${p.href}` : ""}: ${p.blurb} Stack: ${p.stack.join(", ")}.`),
    "",
    "## Skills",
    "",
    ...stack.map((g) => `- ${g.group}: ${g.items.join(", ")}`),
    "",
    "## Journey",
    "",
    ...timeline.map((t) => `- ${t.when} — ${t.title} (${t.org}): ${t.text}`),
    "",
    "## FAQ",
    "",
    ...FAQ.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Links",
    "",
    ...profile.socials.map((s) => `- [${s.label}](${s.href})`),
    `- [Source code of this site](https://github.com/KrArjan/Portfolio-V2)`,
    "",
  ];
  return lines.join("\n");
}
