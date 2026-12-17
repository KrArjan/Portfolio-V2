<div align="center">

<img src="docs/media/loader.webp" alt="Loader: tile grid flickers, name decodes, tiles flip away to reveal the hero" width="100%" />

# Portfolio V2

**A dark, sound-reactive developer portfolio where every scroll is a transition.**

Next.js 16 · React 19 · GSAP · Lenis · Web Audio. No audio files, no 3D libraries, no UI kit.

[![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-0ae448?logo=greensock&logoColor=black)](https://gsap.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
![Sound](https://img.shields.io/badge/sound-100%25%20synthesised-9d8cff)

[**Tour**](#-the-tour) · [**Quick start**](#-quick-start) · [**Make it yours**](#-make-it-yours) · [**Sound design**](#-sound-design) · [**Easter eggs**](#-easter-eggs) · [**Under the hood**](#-under-the-hood)

</div>

> [!TIP]
> Every demo below is a real 60fps recording of the site, captured frame by frame.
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
    E --> F[Stack keyboard]
    F --> G[Timeline]
    G --> H[Contact]
    H --> I([Footer])
    style D fill:#9d8cff,stroke:#9d8cff,color:#07070a
```

<table>
<tr>
<td width="50%" valign="top">

### Hang your ID
<img src="docs/media/lanyard.webp" alt="Dragging and throwing the lanyard ID card" />

A rope simulated with real physics holds a holographic ID card. **Drag it, throw it, double-click to flip it.** The strap clinks as it swings.

</td>
<td width="50%" valign="top">

### A navbar that changes shape
<img src="docs/media/nav.webp" alt="Navbar morphing from a full-width bar into a floating capsule" />

At the top it's a wide open bar. Scroll, and it **shrinks into a floating glass capsule** with a spinning glow border and a progress line. It hides when you scroll down fast and comes back when you scroll up. Each link icon draws itself in when you hover.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Fly through the O
<img src="docs/media/zoom.webp" alt="Zooming through the O in THE WORK into the projects section" />

"THE WORK" locks in place while you scroll **straight through the hole in the O**. Light streaks rush past, a rising synth sound climbs in pitch, and you land on the projects with a deep hit.

</td>
<td width="50%" valign="top">

### Change the channel
<img src="docs/media/work.webp" alt="Horizontal project reel with generative cover art" />

Projects play as a **sideways reel of TV channels** that you move through by scrolling. Every cover is drawn live by code, and the cards tilt in 3D as they pass.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Everything arrives
<img src="docs/media/reveals.webp" alt="Scroll-scrubbed 3D reveals in the About section" />

Section titles flip in **letter by letter**. Blocks swing in at an angle, and stats rise from deep in the screen. All of it is tied to the scrollbar, so it **plays in reverse when you scroll back up**.

</td>
<td width="50%" valign="top">

### A footer worth reaching
<img src="docs/media/footer.webp" alt="Timeline, contact form and the giant footer wordmark" />

A timeline that draws itself, a contact form that "transmits" your message, then a **giant name that rises letter by letter** and a spinning back-to-top badge.

</td>
</tr>
</table>

---

## ⚡ Quick start

```bash
git clone https://github.com/KrArjan/Portfolio-V2.git
cd Portfolio-V2
npm install
npm run dev            # → http://localhost:3000
```

| Command | Does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build (fully static) |
| `npm start` | Serve the production build |

> [!NOTE]
> Needs **Node 20+**. The site prerenders to static HTML, so it deploys anywhere: Vercel, Netlify, Cloudflare Pages or any static host.

---

## 🎨 Make it yours

**All of the content lives in one file:** [`src/data/profile.ts`](src/data/profile.ts).

<details>
<summary><b>✏️ Name, role, about, stats</b></summary>

<br/>

```ts
export const profile = {
  firstName: "ARJAN",
  lastName: "KUMAR",
  role: "Full-Stack Developer",
  location: "India",
  // about text, stats, timezone for the live clock…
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
  // icon: github | linkedin | instagram | x | resume | mail …
]
```

The icons are inline SVGs in [`Icons.tsx`](src/components/Icons.tsx). To add one, add a path there and its name to `IconName`.
</details>

<details>
<summary><b>🗂 Projects, stack, timeline</b></summary>

<br/>

- **Projects** become cards in the Work reel, each with generated cover art. Change its `hue` to recolour the cover.
- **Stack** entries become the keys of a playable keyboard, and each one plays a note.
- **Timeline** entries draw in along a glowing line as you scroll.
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

## 🔊 Sound design

Every sound is **synthesised live** in [`src/lib/sfx.ts`](src/lib/sfx.ts) with the Web Audio API: oscillators, filtered noise and envelopes. The project ships **0 bytes of audio**.

| Moment | What you hear |
|---|---|
| Scrolling | Wind that swells and brightens with scroll speed, and goes silent when you stop |
| Diving into "THE WORK" | A rising synth whose pitch follows your scroll, ending in a deep hit with a shimmer |
| 3D reveals | An airy swoosh, panned left or right to match the swing |
| Navbar morph | A rising chirp into the capsule, a falling one back out |
| Hover / click | Soft ticks and clicks |
| Section jumps | A whoosh through the frequency shutter |
| Stack keys | Musical notes (pentatonic, so they always sound good together) |
| ID card | A grab, a release and strap clinks |
| Loader | Tiny digital blips |

---

## 🥚 Easter eggs

<details>
<summary><b>Press <kbd>/</kbd> anywhere</b>: a hidden terminal</summary>

<br/>

```text
$ help        list commands
$ whoami      who built this
$ projects    list the work
$ stack       tools of the trade
$ socials     where to find me
$ goto work   fly to a section
$ sound off   mute / unmute
$ hire        😏
$ sudo …      nice try
$ rm -rf /    …go on
$ clear | exit
```

<kbd>↑</kbd>/<kbd>↓</kbd> step through your command history, and <kbd>Esc</kbd> closes the terminal.
</details>

<details>
<summary><b>More secrets</b></summary>

<br/>

- Double-click the ID card to flip it over.
- Click anywhere on the hero's dot grid to send out a ripple.
- Play a tune on the stack keyboard.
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
│  ├─ layout.tsx        fonts + scroll-to-top-before-paint script
│  ├─ page.tsx          section order
│  └─ globals.css       all styles (one file, organised by section)
├─ components/
│  ├─ Experience.tsx    Lenis smooth scroll, shutter transitions, global SFX
│  ├─ Boot.tsx          tile-grid loader that waits for real fonts + page load
│  ├─ Nav.tsx           transforming navbar
│  ├─ Hero.tsx          dot field + lanyard
│  ├─ Lanyard.tsx       verlet rope, fixed 60 Hz physics
│  ├─ ZoomThrough.tsx   pinned "THE WORK" warp
│  ├─ Work.tsx          pinned horizontal reel
│  ├─ Reveals.tsx       data-reveal system
│  ├─ Terminal.tsx      hidden terminal
│  └─ …                 About, Stack, Timeline, Contact, Footer, Cursor, Marquee
├─ data/profile.ts      ← all content
└─ lib/
   ├─ sfx.ts            procedural audio engine
   ├─ scramble.ts       text-decode effect
   └─ theme.ts          reads the accent colour for canvases
```
</details>

<details>
<summary><b>Notes for hacking on it</b></summary>

<br/>

- **Pinned sections must be created in page order.** ScrollTrigger works out each pin's spacing in the order the pins are created. That's why `ZoomThrough` builds its pin on mount rather than after the loader finishes.
- **The page always loads at the top.** It turns off the browser's scroll restoration and clears ScrollTrigger's scroll memory. Pinned sections and the loader break if a reload resumes mid-page.
- **Physics uses a fixed timestep.** Throttled background tabs and 120 Hz screens get the same rope behaviour.
- **Audio unlocks on the first gesture.** Browsers block sound until a click, tap or key press. The engine waits for one and then plays.
- **Reduced motion is respected.** With `prefers-reduced-motion`, the loader, the zoom-through and the scroll reveals are skipped.
</details>

<details>
<summary><b>Performance</b></summary>

<br/>

- Fully static build, with no data fetching at runtime.
- The dot grid and project covers stop drawing when they're off-screen.
- Only `transform`, `opacity` and `filter` are animated, so nothing triggers layout work.
- Fonts load through `next/font`, so text doesn't flash or shift as they arrive.
</details>

---

<div align="center">

<img src="docs/media/hero.jpg" alt="Hero section" width="100%" />

Designed and built by **Arjan Kumar** · Inspired by the craft of the creative-dev community.<br/>
If it made you scroll twice, leave a ⭐

</div>
