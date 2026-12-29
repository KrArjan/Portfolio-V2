import type { Metadata } from "next";
import { profile, projects, seo, stack, timeline } from "@/data/profile";
import { aboutData, ABOUT_TITLE, ALT_NAMES, FAQ, FULL_NAME, jsonLd, SITE_DESCRIPTION, SITE_URL } from "@/data/site";

// The plain-text profile: who this is, every name they go by, and links that prove it.
// No scripts or animation, so people, search engines and AI assistants all read the same page.
const description = `Who ${FULL_NAME} is: ${ALT_NAMES.length ? "names, " : ""}background, projects, skills and official links. ${profile.role}, ${profile.location}.`;

export const metadata: Metadata = {
  title: { absolute: ABOUT_TITLE },
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: "/about",
    siteName: `${FULL_NAME} — Portfolio`,
    title: ABOUT_TITLE,
    description,
    locale: "en_US",
    username: seo.username,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: seo.card.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: ABOUT_TITLE,
    description,
    images: [{ url: "/twitter-image", alt: seo.card.alt }],
    ...(seo.xHandle ? { creator: seo.xHandle, site: seo.xHandle } : {}),
  },
};

export default function AboutPage() {
  const web = profile.socials.filter((s) => s.href.startsWith("http"));
  return (
    <main className="bio" id="main" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(aboutData(description)) }} />
      <nav className="bio__crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            {/* a full page load: the portfolio starts with its own intro */}
            <a href="/">Home</a>
          </li>
          <li aria-current="page">About</li>
        </ol>
      </nav>

      <header className="bio__head">
        <div>
          <h1 className="display">{FULL_NAME}</h1>
          <p className="bio__lead">{FAQ[0]?.a ?? SITE_DESCRIPTION}</p>
        </div>
        <img src="/avatar.jpg" alt={`${FULL_NAME}, ${profile.role}`} width={200} height={200} />
      </header>

      {ALT_NAMES.length > 0 && (
        <section aria-labelledby="names">
          <h2 id="names" className="display">Also known as</h2>
          <ul className="bio__tags">
            {ALT_NAMES.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          {seo.nameNote && <p>{seo.nameNote}</p>}
        </section>
      )}

      <section aria-labelledby="facts">
        <h2 id="facts" className="display">At a glance</h2>
        <dl className="bio__facts">
          <div><dt>Name</dt><dd>{FULL_NAME}</dd></div>
          <div><dt>Role</dt><dd>{profile.role}</dd></div>
          {seo.founded.length > 0 && <div><dt>Founder of</dt><dd>{seo.founded.map((o) => o.name).join(", ")}</dd></div>}
          <div><dt>Based in</dt><dd>{profile.location}</dd></div>
          <div><dt>Website</dt><dd><a href="/">{SITE_URL.replace(/^https?:\/\/(www\.)?/, "")}</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
        </dl>
      </section>

      <section aria-labelledby="story">
        <h2 id="story" className="display">In my own words</h2>
        <p>{profile.about}</p>
      </section>

      <section aria-labelledby="projects">
        <h2 id="projects" className="display">Projects</h2>
        {projects.map((p) => (
          <article key={p.title}>
            <h3>{p.href.startsWith("http") ? <a href={p.href}>{p.title}</a> : p.title}</h3>
            <p className="bio__meta">{p.kind} · {p.year}</p>
            <p>{p.blurb}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="skills">
        <h2 id="skills" className="display">Skills</h2>
        <dl className="bio__facts">
          {stack.map((g) => (
            <div key={g.group}><dt>{g.group}</dt><dd>{g.items.join(", ")}</dd></div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="journey">
        <h2 id="journey" className="display">Journey</h2>
        {timeline.map((t) => (
          <article key={t.when + t.title}>
            <h3>{t.title}, {t.org}</h3>
            <p className="bio__meta">{t.when}</p>
            <p>{t.text}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="links">
        <h2 id="links" className="display">Official profiles</h2>
        <ul className="bio__links">
          {web.map((s) => (
            <li key={s.label}>
              <a href={s.href} rel="me">{s.label}</a>
            </li>
          ))}
        </ul>
        <p><a className="bio__back" href="/">See the full portfolio</a></p>
      </section>
    </main>
  );
}
