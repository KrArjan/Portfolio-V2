<div align="center">

<a href="https://cdn.jsdelivr.net/gh/KrArjan/Portfolio-V2@main/docs/media/144fps/loader.mp4"><img src="docs/media/72fps/loader.webp" alt="Animated Next.js developer portfolio template: a tile grid flickers, the name decodes, then the tiles flip away to reveal the hero" width="100%" /></a>

# Portfolio V2: animated developer portfolio template for Next.js

**A free, open-source developer portfolio template where every scroll is a transition.**<br/>
Dark, animated and sound-reactive, built with Next.js 16, React 19, TypeScript, GSAP and Lenis. Edit one file to make it yours.

Made by **[Arjan Kumar (KrArjan)](https://www.krarjan.dev)**, a student developer from India, who runs his own site on it.<br/>
No audio files, no 3D libraries, no UI kit.

<a href="https://www.krarjan.dev"><img src="https://img.shields.io/badge/▶%20View%20the%20live%20site-9d8cff?style=for-the-badge&labelColor=07070a" alt="View the live site" height="38" /></a>

[![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-0ae448?logo=greensock&logoColor=black)](https://gsap.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
![Sound](https://img.shields.io/badge/sound-100%25%20synthesised-9d8cff)<br/>
![Lighthouse Performance](https://img.shields.io/badge/Performance-100-0cce6b?logo=lighthouse&logoColor=white)
![Lighthouse Accessibility](https://img.shields.io/badge/Accessibility-100-0cce6b?logo=lighthouse&logoColor=white)
![Lighthouse Best Practices](https://img.shields.io/badge/Best%20Practices-100-0cce6b?logo=lighthouse&logoColor=white)
![Lighthouse SEO](https://img.shields.io/badge/SEO-100-0cce6b?logo=lighthouse&logoColor=white)

[**Tour**](#-the-tour) · [**Quick start**](#-quick-start) · [**Make it yours**](#-make-it-yours) · [**SEO & AI-ready**](#-seo-aeo--geo) · [**Sound design**](#-sound-design) · [**Easter eggs**](#-easter-eggs) · [**Under the hood**](#-under-the-hood) · [**FAQ**](#-faq) · [**Contributing**](CONTRIBUTING.md) · [**Author**](#-about-the-author)

</div>

> [!TIP]
> Every demo is recorded from the real site at **144 fps**, frame by frame. The previews here play at 72 fps, because browsers slow down faster images. **Click any of them for the full 144 fps video.**
>
> Wear headphones. Sound is **on by default** and starts on your first click: the browser won't allow it before that. The speaker icon in the nav mutes it, and the site remembers your choice.

---

## 🎬 The tour

The page is one continuous journey, and every section hands off to the next one:

```mermaid
flowchart LR
    A([Loader]) --> B[Hero + ID card]
    B --> C[About]
    C --> D{{"THE WORK<br/>zoom-through"}}
    D --> E[Work reel]
    E --> F[Stack pads]
    F --> G[Timeline]
    G --> Q[Quick answers]
    Q --> H[Contact]
    H --> I([Footer])
    style D fill:#9d8cff,stroke:#9d8cff,color:#07070a
```

<table>
<tr>
<td width="50%" valign="top">

### Hang your ID
<a href="https://cdn.jsdelivr.net/gh/KrArjan/Portfolio-V2@main/docs/media/144fps/lanyard.mp4"><img src="docs/media/72fps/lanyard.webp" alt="Dragging and throwing the lanyard ID card" /></a>

A rope simulated with real physics holds a holographic ID card. **Drag it, throw it, double-click to flip it.** The strap clinks as it swings.

</td>
<td width="50%" valign="top">

### A navbar that changes shape
<a href="https://cdn.jsdelivr.net/gh/KrArjan/Portfolio-V2@main/docs/media/144fps/nav.mp4"><img src="docs/media/72fps/nav.webp" alt="Navbar morphing from a full-width bar into a floating capsule" /></a>

At the top it's a wide open bar. Scroll, and it **shrinks into a floating glass capsule** with a spinning glow border and a progress line. It hides when you scroll down fast and comes back when you scroll up. Each link icon draws itself in when you hover.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Fly through the O
<a href="https://cdn.jsdelivr.net/gh/KrArjan/Portfolio-V2@main/docs/media/144fps/zoom.mp4"><img src="docs/media/72fps/zoom.webp" alt="Zooming through the O in THE WORK into the projects section" /></a>

"THE WORK" locks in place and one small scroll **dives straight through the hole in the O**: it plays through on its own in about a second, with light streaks over a low, building drone, which lets go into a soft breath of air as you land on the projects. Scroll back and it rewinds.

</td>
<td width="50%" valign="top">

### Change the channel
<a href="https://cdn.jsdelivr.net/gh/KrArjan/Portfolio-V2@main/docs/media/144fps/work.mp4"><img src="docs/media/72fps/work.webp" alt="Horizontal project reel with generative cover art" /></a>

Projects play as a **sideways reel of TV channels** that you move through by scrolling. Every cover is drawn live by code, and the cards tilt in 3D as they pass. On phones the reel is a row you swipe.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Everything arrives
<a href="https://cdn.jsdelivr.net/gh/KrArjan/Portfolio-V2@main/docs/media/144fps/reveals.mp4"><img src="docs/media/72fps/reveals.webp" alt="Scroll-scrubbed 3D reveals in the About section" /></a>

Section titles flip in **letter by letter**. Blocks swing in at an angle, and stats rise from deep in the screen. All of it is tied to the scrollbar, so it **plays in reverse when you scroll back up**.

</td>
<td width="50%" valign="top">

### A footer worth reaching
<a href="https://cdn.jsdelivr.net/gh/KrArjan/Portfolio-V2@main/docs/media/144fps/footer.mp4"><img src="docs/media/72fps/footer.webp" alt="Timeline, contact form and the giant footer wordmark" /></a>

A timeline that draws itself, a contact form that sends a real email, then a **giant name that rises letter by letter** and a spinning back-to-top badge.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Play the stack
<a href="https://cdn.jsdelivr.net/gh/KrArjan/Portfolio-V2@main/docs/media/144fps/stack.mp4"><img src="docs/media/72fps/stack.webp" alt="Playing the stack pads: each tool lights up with its logo and moves the sound wave" /></a>

Every tool is a pad on a **playable pad machine**. Hover or tap to hear its note and see its logo on the screen, or press a group to strum it.

</td>
<td width="50%" valign="top">

### Ask it anything
<a href="https://cdn.jsdelivr.net/gh/KrArjan/Portfolio-V2@main/docs/media/144fps/ask.mp4"><img src="docs/media/72fps/ask.webp" alt="The Ask me terminal answering what are you building with project cards" /></a>

Press <kbd>/</kbd> or the **Ask me** button and type a normal question. It answers with cards, using only what's on the site. No AI service involved.

</td>
</tr>
</table>

---

## ⚡ Quick start

**Making your own portfolio?** [**Fork this repo**](https://github.com/KrArjan/Portfolio-V2/fork), then clone your fork instead.

```bash
git clone https://github.com/KrArjan/Portfolio-V2.git
cd Portfolio-V2
npm install
npm run dev            # → http://localhost:3000
```

| Command | Does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run check` | Types, tests and a production build (tests need Node 22.18+) |

> [!NOTE]
> Needs **Node 20+**. The page is prerendered to static HTML. The contact form is one small server route, so host it somewhere that runs Next.js, such as Vercel.

---

## 🎨 Make it yours

**Every word lives in one file:** [`src/data/profile.ts`](src/data/profile.ts). It ships with a made-up person, Alex Doe, so you can see where everything goes.

1. Fill in `profile.ts` from top to bottom.
2. Swap the pictures, keeping the names and shapes: `public/avatar.jpg` (1000×1000), `src/assets/card.webp` (460×314), `src/assets/avatar.webp` (120×120), `src/app/icon.png` (96×96) and `src/app/apple-icon.png` (180×180).
3. Replace the details in the table below, then run `npm run check` and deploy.

| Also replace | Where |
|---|---|
| Name and contact | `public/humans.txt` |
| Where people report security problems | `SECURITY.md` and `.github/ISSUE_TEMPLATE/config.yml` (**these point to me until you change them**) |
| Project description, author and repo link | `package.json` |
| Source code link, if you publish your own copy | `sourceCode` in `src/data/profile.ts`, and the clone address in `CONTRIBUTING.md` |
| Domain and contact form keys | environment variables, see [Contact form set-up](#%EF%B8%8F-contact-form-set-up) |
| This README and its recordings | `README.md`, `docs/media/` |
| Second live branch, if you don't use one | `krarjan.dev` in `.github/workflows/ci.yml` |

Keep the copyright line in `LICENSE`: that's the one thing the MIT license asks for. You can add your own below it.

> [!NOTE]
> `main` is this clean template. My own site runs from the [`krarjan.dev`](https://github.com/KrArjan/Portfolio-V2/tree/krarjan.dev) branch, which differs only in the content file and pictures. It's a good way to see a filled-in version.

<details>
<summary><b>✏️ Name, role, about, stats</b></summary>

<br/>

```ts
export const profile = {
  firstName: "ALEX",
  lastName: "DOE",
  role: "Web Developer",
  location: "Earth",
  // tagline, about, stats, timezone for the live clock, footer status…
};
```

The loader, nav, hero, ID card and footer wordmark all read their text from here.
</details>

<details>
<summary><b>🔗 Socials and icons</b></summary>

<br/>

```ts
socials: [
  { label: "GitHub",   href: "https://github.com/you",   icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/you", icon: "linkedin" },
  // icon: github | linkedin | discord | x | mail | reddit | steam | spotify | instagram | resume
]
```

The first five socials also form the icon row in the hero. The icons are inline SVGs in [`Icons.tsx`](src/components/Icons.tsx). To add one, add a path there and its name to `IconName`.
</details>

<details>
<summary><b>🗂 Projects, stack, timeline</b></summary>

<br/>

- **Projects** become cards in the Work reel, each with generated cover art. Change its `hue` to recolour the cover.
- **Stack** entries become the pads of a playable pad machine, each with its logo and its own note. On phones it shows one group at a time. A new tool needs an entry in [`tech.ts`](src/data/tech.ts) and a symbol in `public/stack.svg`.
- **Timeline** entries draw in along a glowing line as you scroll.
</details>

<details>
<summary><b>🌐 Domain, SEO text and FAQ</b></summary>

<br/>

Search and sharing settings are the `seo` and `faq` parts of `profile.ts`: the page title, description, keywords and the **Quick answers** (shown on the page and sent to search engines as structured data). What the "Ask me" terminal says is in `talk`.

On Vercel your address is picked up by itself. For your own domain, set `seo.url` or this environment variable, and every canonical URL, sitemap entry, social card and structured-data link follows:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.dev
```
</details>

<details>
<summary><b>🌈 Accent colour</b></summary>

<br/>

Two variables at the top of [`globals.css`](src/app/globals.css) re-theme everything, canvases included:

```css
:root {
  --accent: #9d8cff;
  --accent-rgb: 157, 140, 255;
}
```
</details>

<details>
<summary><b>✨ Add a reveal to anything</b></summary>

<br/>

Put a `data-reveal` attribute on any element and [`Reveals.tsx`](src/components/Reveals.tsx) animates it:

| Attribute | Effect |
|---|---|
| `data-reveal="card"` (+ `data-dir="left\|right\|up"`) | 3D swing-in tied to the scrollbar, with a swoosh sound |
| `data-reveal="depth"` | Children rise one by one from deep in the screen |
| `data-reveal="lines"` | Text lines slide up out of masks |
| `data-reveal="fade"` | Rise and come into focus from a blur |
| `data-reveal="clip"` | Wipe open from the bottom |
| `data-reveal="stagger"` | Children cascade in one after another |
| `class="skew-on-scroll"` | Leans with your scroll speed |
</details>

---

## 🔎 SEO, AEO & GEO

Built to be found by search engines, quoted by answer engines and understood by AI assistants. Everything is generated from the same data file, so it never drifts from what's on the page.

| | What ships |
|---|---|
| **Search (SEO)** | Title and description, canonical URL, Open Graph and Twitter cards with a generated 1200×630 preview image, icons, web manifest, `robots.txt`, `sitemap.xml` |
| **Structured data** | One JSON-LD graph: `Person` (with every profile in `sameAs` and other names in `alternateName`), `Organization` for what you founded, `WebSite`, `ProfilePage`, the projects as an `ItemList`, and `FAQPage` |
| **Answer engines (AEO)** | A visible *Quick answers* section: short, answer-first replies to "who is…", "what does he build…", "how to contact…" |
| **Profile page** | [`/about`](https://www.krarjan.dev/about): a plain, script-free page saying who you are, the other names you go by and your official links |
| **AI assistants (GEO)** | [`/llms.txt`](https://www.krarjan.dev/llms.txt): a plain-text profile for language models; AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…) explicitly allowed |
| **Crawlable by default** | Every section, including collapsed FAQ answers, is in the server-rendered HTML, with one `h1` and an ordered heading outline |

<details>
<summary><b>Lighthouse scores</b></summary>

<br/>

Measured on the production build with Lighthouse 13:

| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Desktop | 100 | 100 | 100 | 100 |
| Mobile | 98–100 | 100 | 100 | 100 |

That's the production build on a local machine. The live site at krarjan.dev scores 99 on desktop and 97–99 on mobile, because the loader covers the page for a moment. Lighthouse 13's *Agentic Browsing* score is 100 on both.

Lighthouse slows the CPU 4× for the mobile test, so that score moves a point or two between runs and machines.
</details>

---

## 🔊 Sound design

Every sound is **synthesised live** in [`src/lib/sfx.ts`](src/lib/sfx.ts) with the Web Audio API: oscillators, filtered noise and envelopes. The project ships **0 bytes of audio**.

| Moment | What you hear |
|---|---|
| Scrolling | Wind that swells and brightens with scroll speed, and goes silent when you stop |
| Diving into "THE WORK" | A low drone and dark air that build as you go in, with a pulse that speeds up, then lets go into a soft breath of air and a quiet chord |
| 3D reveals | An airy swoosh, panned left or right to match the swing |
| Navbar morph | A rising chirp into the capsule, a falling one back out |
| Hover / click | Soft ticks and clicks |
| Section jumps | A whoosh through the frequency shutter |
| Stack pads | Warm electric-piano notes that always sound good together, panned across the grid; pressing adds a soft thump, groups strum |
| ID card | A grab, a release and strap clinks |
| Loader | Tiny digital blips |

---

## 🥚 Easter eggs

<details>
<summary><b>Press <kbd>/</kbd> anywhere</b>: ask me anything</summary>

<br/>

Type a normal question ("what are you building?", "do you know docker", typos welcome) and get an answer with cards, or tap a quick question. It runs in the browser with no AI service or API key, and answers only from [`profile.ts`](src/data/profile.ts), so it never makes things up. The matching lives in [`ask.ts`](src/lib/ask.ts).

Shortcuts: `take me to work`, `sound off`, `clear`, `exit`. <kbd>↑</kbd>/<kbd>↓</kbd> step through your questions, and <kbd>Esc</kbd> closes it.
</details>

<details>
<summary><b>More secrets</b></summary>

<br/>

- Double-click the ID card to flip it over.
- Click anywhere on the hero's dot grid to send out a ripple.
- Play a tune on the stack pads, or strum a whole group.
- Hover the giant footer name.
</details>

---

## 🧠 Under the hood

<details>
<summary><b>Architecture</b></summary>

<br/>

```text
src/
├─ app/
│  ├─ layout.tsx        fonts, metadata, JSON-LD, scroll-to-top-before-paint script
│  ├─ page.tsx          section order (Suspense-chunked hydration)
│  ├─ opengraph-image   generated social preview (also twitter-image, icon, apple-icon)
│  ├─ robots.ts · sitemap.ts · manifest.ts
│  ├─ api/contact/      contact form endpoint
│  ├─ llms.txt/         plain-text profile for AI assistants
│  └─ globals.css       all styles (one file, organised by section)
├─ components/
│  ├─ Experience.tsx    Lenis smooth scroll, shutter transitions, global SFX
│  ├─ Boot.tsx          tile-grid loader that waits for real fonts (and page load on desktop)
│  ├─ Nav.tsx           transforming navbar
│  ├─ Hero.tsx          dot field + lanyard
│  ├─ Lanyard.tsx       verlet rope, fixed 120 Hz physics
│  ├─ ZoomThrough.tsx   pinned "THE WORK" warp
│  ├─ Work.tsx          pinned horizontal reel
│  ├─ Reveals.tsx       data-reveal system
│  ├─ Terminal.tsx      ask-me-anything terminal
│  ├─ Faq.tsx           quick answers (mirrors the FAQ structured data)
│  └─ …                 About, Stack, Timeline, Contact, Footer, Cursor, Marquee
├─ data/
│  ├─ profile.ts        ← every word about you
│  └─ site.ts           turns it into SEO tags, structured data and llms.txt
└─ lib/
   ├─ ask.ts            answers for the terminal, matched in the browser
   ├─ contact.ts · ratelimit.ts · turnstile.ts   contact form rules and protection
   ├─ idle.ts           runs setup work one small task at a time after load
   ├─ sfx.ts            procedural audio engine
   ├─ scramble.ts       text-decode effect
   └─ theme.ts          reads the accent colour for canvases
```
</details>

<details>
<summary><b>Notes for hacking on it</b></summary>

<br/>

- **Pinned sections are held by CSS, not by ScrollTrigger.** `ZoomThrough` and `Work` use `position: sticky` inside a taller wrapper. A JavaScript pin switches to `position: fixed`, which browsers count as a full-screen layout shift.
- **Scroll triggers must be created in page order.** `Work` sets its own height when it mounts, and everything below it is measured after that.
- **The page always loads at the top.** It turns off the browser's scroll restoration and clears ScrollTrigger's scroll memory. Pinned sections and the loader break if a reload resumes mid-page.
- **Physics uses a fixed timestep.** Throttled background tabs and 120 Hz screens get the same rope behaviour.
- **Audio unlocks on the first gesture.** Browsers block sound until a click, tap or key press. The engine waits for one and then plays.
- **Reduced motion is respected.** With `prefers-reduced-motion`, the loader, the zoom-through and the scroll reveals are skipped.
</details>

<details>
<summary><b>Performance</b></summary>

<br/>

- The page is static HTML. The only request it makes later is the contact form, and the captcha loads only when you get near it.
- Heavy setup runs as a queue of small tasks after load, and hydration is split into chunks, so the page never blocks for long.
- Phones and touch devices get a lighter rendering path: no grain or backdrop blurs, 1× canvases, one-shot reveals.
- The dot grid, project covers, ID card physics and marquee stop when they're off-screen.
- Only `transform`, `opacity` and `filter` are animated, so nothing triggers layout work.
- Layout shift stays close to zero, even while scrolling: changing words sit in fixed-width boxes and pinned sections use CSS.
- Fonts load through `next/font`, so text doesn't flash or shift as they arrive.
</details>

---

## ✉️ Contact form set-up

The form works without any set-up by opening the visitor's email app. To receive messages directly, copy [`.env.example`](.env.example) to `.env.local` and fill it in (on Vercel: Settings → Environment Variables, then redeploy). All three services have a free plan.

| Service | What it does | Variables |
|---|---|---|
| [Cloudflare Turnstile](https://dash.cloudflare.com/?to=/:account/turnstile) | Keeps bots out | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` |
| [Resend](https://resend.com) | Sends the email | `RESEND_API_KEY`, `CONTACT_TO` |
| [Upstash Redis](https://upstash.com) *(recommended)* | Shares rate limits between server instances | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` |

How the endpoint is protected, and how to report a problem: [SECURITY.md](SECURITY.md).

---

## ❓ FAQ

**What is Portfolio V2?**<br/>
A free, open-source portfolio website template for developers, built with Next.js 16, React 19, TypeScript, GSAP and Lenis. It has scroll-driven animations, a physics ID card, live-generated sound, a project reel, a working contact form and an "Ask me" terminal.

**Can I use it for my own portfolio?**<br/>
Yes, for free, including commercial use, under the MIT license. Keep the copyright line in `LICENSE`, and swap in your own name, photo, writing and projects.

**How do I put my own details in?**<br/>
Edit [`src/data/profile.ts`](src/data/profile.ts) and replace the pictures. The page, SEO tags, structured data, `llms.txt` and terminal answers all read from that file. See [Make it yours](#-make-it-yours).

**Do I need to know GSAP or animation?**<br/>
No. The animations work with whatever content you put in. To animate something new, add a `data-reveal` attribute to it.

**Where can I host it?**<br/>
Anywhere that runs Next.js. Vercel's free plan is enough for a personal portfolio. The contact form also works with free plans of Cloudflare Turnstile, Resend and Upstash.

**Does it work on phones, and is it fast?**<br/>
Yes. Phones get a lighter version of the effects. See the [Lighthouse scores](#-seo-aeo--geo).

**Does it use Tailwind CSS or Three.js?**<br/>
No. The styles are one plain CSS file, and the 3D look comes from CSS transforms and canvas.

**Can I turn the sound off?**<br/>
Visitors can mute it with the speaker button in the navbar, and the site remembers their choice.

---

## 📄 License

The code is [MIT](LICENSE): use it, change it, learn from it. My name, photo, writing and project descriptions are not part of that, so please swap in your own. Product logos belong to their owners.

---

## 👋 About the author

<img src="docs/media/hero-2027.jpg" alt="Hero of Arjan Kumar's portfolio: name, role and the hanging ID card" width="100%" />

[**Arjan Kumar**](https://www.krarjan.dev/about), also known as Kumar Arjan, Kr Arjan or [KrArjan](https://github.com/KrArjan), is a developer from India, building since 2021: websites, Discord bots, automation and hosting. Founder of **Marvique Studios**, a development agency, and [**DynoXium**](https://www.dynoxium.com/), a cloud hosting platform.

<p>
<a href="https://www.krarjan.dev"><img src="https://img.shields.io/badge/Website-07070a?style=flat-square&logo=vercel&logoColor=white" alt="Website" /></a>
<a href="https://www.linkedin.com/in/krarjan/"><img src="https://img.shields.io/badge/LinkedIn-0a66c2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
<a href="https://x.com/KrArjan_"><img src="https://img.shields.io/badge/X-000?style=flat-square&logo=x&logoColor=white" alt="X" /></a>
<a href="https://discord.com/users/606851356854321171"><img src="https://img.shields.io/badge/Discord-5865f2?style=flat-square&logo=discord&logoColor=white" alt="Discord" /></a>
<a href="mailto:hello@krarjan.dev"><img src="https://img.shields.io/badge/Email-9d8cff?style=flat-square&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

---

<div align="center">

Designed and built by **Arjan Kumar** · Inspired by the craft of the creative-dev community.<br/>
If it made you scroll twice, leave a ⭐

</div>
