# Contributing

Thanks for taking a look. Bug fixes, accessibility and performance improvements are very welcome. For a new feature or a visual change, open an issue first: this is a personal site, so not every idea will fit.

```bash
git clone https://github.com/KrArjan/Portfolio-V2.git
cd Portfolio-V2
npm install
cp .env.example .env.local   # optional: turns the contact form on
npm run dev
```

Before opening a pull request:

```bash
npm run check   # types, tests and a production build (tests need Node 22.18+)
```

- Try it at phone width and with a keyboard, not only with a mouse.
- Respect `prefers-reduced-motion` for anything that moves.
- Animate `transform` and `opacity`; avoid reading layout inside scroll or frame handlers.
- Pin sections with CSS `position: sticky` and create scroll triggers in page order (see "Notes for hacking on it" in the README).

Using this as a base for your own portfolio? Go ahead. Please replace the name, photo, writing and projects with your own: see [License](README.md#-license).
