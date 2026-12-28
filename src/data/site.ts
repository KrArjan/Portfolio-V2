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

const sameAs = profile.socials.map((s) => s.href).filter((h) => h.startsWith("http"));

/** One @graph describing the person, the site, the page, the work and the FAQ. */
export function structuredData() {
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: FULL_NAME,
    alternateName: ALT_NAMES,
    givenName: FULL_NAME.split(" ")[0],
    familyName: FULL_NAME.split(" ").slice(1).join(" "),
    jobTitle: profile.role,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}/avatar.jpg`,
    email: `mailto:${profile.email}`,
    ...(seo.country
      ? {
          nationality: { "@type": "Country", name: seo.country.name },
          homeLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: seo.country.code } },
        }
      : {}),
    sameAs,
    knowsAbout: [...new Set(stack.flatMap((g) => g.items))].concat(seo.knowsAbout),
    ...(seo.worksFor ? { worksFor: { "@type": "Organization", ...seo.worksFor } } : {}),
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
    `- [Source code of this site](${seo.sourceCode}): an open-source animated portfolio template (Next.js, React, TypeScript, GSAP, Lenis; MIT license)`,
    "",
  ];
  return lines.join("\n");
}
