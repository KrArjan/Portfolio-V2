import { faq, profile, projects, seo, stack, timeline } from "./profile";

/**
 * Turns profile.ts into what search engines and AI assistants read. Nothing to edit here.
 * Address: NEXT_PUBLIC_SITE_URL, else seo.url, else the one Vercel gives the project.
 */
const onVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || seo.url || (onVercel ? `https://${onVercel}` : "http://localhost:3000")).replace(/\/$/, "");

export const FULL_NAME = seo.fullName;
export const ALT_NAMES = seo.otherNames;
export const SITE_TITLE = seo.title;
export const SITE_DESCRIPTION = seo.description;
export const KEYWORDS = seo.keywords;
export const FAQ = faq;
/** "About X, also known as Y and Z" */
export const ABOUT_TITLE = `About ${FULL_NAME}${ALT_NAMES.length ? `, also known as ${ALT_NAMES.slice(0, 2).join(" and ")}` : ""}`;

/** JSON that is safe inside a <script> tag */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

const sameAs = profile.socials.map((s) => s.href).filter((h) => h.startsWith("http"));

const orgId = (name: string) => `${SITE_URL}/#org-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

/** The person, what they founded and the site: the same on every page, so it always reads as one identity */
function identity() {
  const founded = seo.founded.map((o) => ({
    "@type": "Organization",
    "@id": orgId(o.name),
    ...o,
    founder: { "@id": `${SITE_URL}/#person` },
  }));
  const jobs = [...(seo.worksFor ? [{ "@type": "Organization", ...seo.worksFor }] : []), ...founded.map((o) => ({ "@id": o["@id"] }))];
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: FULL_NAME,
    alternateName: ALT_NAMES,
    givenName: FULL_NAME.split(" ")[0],
    familyName: FULL_NAME.split(" ").slice(1).join(" "),
    jobTitle: profile.role,
    description: SITE_DESCRIPTION,
    ...(seo.nameNote ? { disambiguatingDescription: seo.nameNote } : {}),
    url: SITE_URL,
    mainEntityOfPage: { "@id": `${SITE_URL}/#profile` },
    image: { "@type": "ImageObject", url: `${SITE_URL}/avatar.jpg`, caption: FULL_NAME },
    email: `mailto:${profile.email}`,
    ...(seo.country
      ? {
          nationality: { "@type": "Country", name: seo.country.name },
          homeLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: seo.country.code } },
        }
      : {}),
    sameAs,
    knowsAbout: [...new Set(stack.flatMap((g) => g.items))].concat(seo.knowsAbout),
    ...(jobs.length ? { worksFor: jobs } : {}),
  };
  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: FULL_NAME,
    alternateName: ALT_NAMES,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#person` },
  };
  return [person, ...founded, website];
}

/** The /about page: the same person, plus where the page sits */
export function aboutData(description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...identity(),
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#page`,
        url: `${SITE_URL}/about`,
        name: ABOUT_TITLE,
        description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        breadcrumb: { "@id": `${SITE_URL}/about#breadcrumb` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/about#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
        ],
      },
    ],
  };
}

/** The portfolio page: the person, the site, the page, the work and the FAQ */
export function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...identity(),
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
        "@type": "SoftwareSourceCode",
        "@id": `${SITE_URL}/#source`,
        name: "Source code of this site",
        description: "Animated developer portfolio template built with Next.js, React, TypeScript, GSAP and Lenis.",
        codeRepository: seo.sourceCode,
        url: seo.sourceCode,
        programmingLanguage: "TypeScript",
        license: "https://opensource.org/license/mit",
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
    `# ${FULL_NAME}${ALT_NAMES.length ? ` (${ALT_NAMES.join(", ")})` : ""}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    ...(seo.nameNote ? [seo.nameNote, ""] : []),
    `- Name: ${FULL_NAME}`,
    ...(ALT_NAMES.length ? [`- Also known as: ${ALT_NAMES.join(", ")}`] : []),
    `- Role: ${profile.role}`,
    ...(seo.founded.length ? [`- Founder of: ${seo.founded.map((o) => o.name).join(", ")}`] : []),
    `- Location: ${profile.location} (${profile.timezone})`,
    `- Website: ${SITE_URL}`,
    `- Full profile: ${SITE_URL}/about`,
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
    `- [Source code of this site](${seo.sourceCode}): an open-source animated portfolio template (Next.js, React, TypeScript, GSAP, Lenis; MIT license)`,
    "",
  ];
  return lines.join("\n");
}
