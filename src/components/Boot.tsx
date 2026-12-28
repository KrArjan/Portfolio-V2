"use client";

import { lite } from "@/lib/theme";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { profile } from "@/data/profile";
import { scrambleTo } from "@/lib/scramble";
import { sfx } from "@/lib/sfx";
import { useExperience } from "./Experience";

const STATUS = [
  "resolving modules",
  "loading typefaces",
  "warming up the gpu",
  "tuning physics",
  "polishing pixels",
  "almost there",
];

/**
 * Loader: flickering tile grid + decoding name + orbit counter.
 * Progress follows real font/page loading; on exit the tiles flip
 * away in a shockwave from the centre and reveal the site.
 */
export default function Boot() {
  const { setBooted } = useExperience();
  const root = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const name = useRef<HTMLSpanElement>(null);
  const status = useRef<HTMLSpanElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const [grid, setGrid] = useState<{ c: number; r: number } | null>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const size = innerWidth < 700 ? 70 : 110;
    setGrid({ c: Math.ceil(innerWidth / size), r: Math.ceil(innerHeight / size) });
  }, []);

  useEffect(() => {
    if (!grid) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setBooted(true);
      setGone(true);
      return;
    }
    // gsap.context → cleanup reverts every tween, so a re-run (React dev double-mount) starts clean
    const gctx = gsap.context(() => {}, root);
    const q = gsap.utils.selector(root);
    const tiles = tilesRef.current!.children;
    const fullName = `${profile.firstName} ${profile.lastName}`;
    const CIRC = 2 * Math.PI * 46;
    const state = { v: 0 };
    let statusIdx = 0;
    let killed = false;

    const paint = () => {
      const v = Math.round(state.v);
      if (num.current) num.current.textContent = String(v).padStart(3, "0");
      if (ring.current) ring.current.style.strokeDashoffset = String(CIRC * (1 - state.v / 100));
      root.current?.style.setProperty("--prog", String(state.v / 100));
      const si = Math.min(STATUS.length - 1, Math.floor((state.v / 100) * STATUS.length));
      if (si !== statusIdx && status.current) {
        statusIdx = si;
        scrambleTo(status.current, STATUS[si], { duration: 0.4 });
      }
    };

    // random tiles flicker while loading
    const flicker = setInterval(() => {
      for (let i = 0; i < 3; i++) {
        const t = tiles[(Math.random() * tiles.length) | 0] as HTMLElement | undefined;
        if (!t) continue;
        t.classList.remove("is-lit");
        void t.offsetWidth;
        t.classList.add("is-lit");
        if (Math.random() < 0.35) sfx.blip();
      }
    }, 90);

    // intro of the loader itself
    // UI starts hidden in CSS (no flash of the server-rendered loader), animates in exactly once
    const intro = gctx.add(() =>
      gsap
        .timeline()
        .fromTo(tiles, { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: { amount: 0.4, grid: [grid.r, grid.c], from: "random" } })
        .fromTo(q(".loader__ui > *"), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: "expo.out", stagger: 0.05 }, 0.05)
        .add(() => name.current && scrambleTo(name.current, fullName, { duration: lite() ? 0.55 : 0.9 }), 0.15)
    ) as gsap.core.Timeline;

    // phones get a quicker version: people wait less there, and frames cost more
    const quick = lite();
    // progress: crawl to 80, finish when the page is really ready
    const crawl = gsap.to(state, { v: 80, duration: quick ? 0.6 : 1, ease: "power2.out", onUpdate: paint });
    const ready = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      // phones only wait for the fonts: the rest keeps loading behind the page
      quick || document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener("load", r, { once: true })),
      new Promise((r) => setTimeout(r, quick ? 600 : 1050)),
    ]);

    ready.then(() => {
      if (killed) return;
      crawl.kill();
      gsap.to(state, {
        v: 100,
        duration: quick ? 0.25 : 0.5,
        ease: "power2.inOut",
        onUpdate: paint,
        onComplete: exit,
      });
    });

    function exit() {
      clearInterval(flicker);
      sfx.whooshIn();
      const tl = gsap.timeline({ onComplete: () => setGone(true) });
      tl.to(q(".loader__flash"), { scaleX: 1, duration: quick ? 0.25 : 0.35, ease: "expo.in" })
        .to(q(".loader__ui"), { scale: 0.92, autoAlpha: 0, filter: "blur(10px)", duration: quick ? 0.3 : 0.45, ease: "power2.in" }, 0)
        .to(q(".loader__flash"), { scaleY: 0, duration: quick ? 0.2 : 0.3, ease: "expo.in" })
        .add(() => setBooted(true))
        .set(root.current, { background: "transparent" })
        .to(
          tiles,
          {
            scale: 0,
            rotate: 90,
            borderRadius: "50%",
            duration: quick ? 0.45 : 0.65,
            ease: "expo.in",
            stagger: { amount: quick ? 0.25 : 0.5, grid: [grid!.r, grid!.c], from: "center" },
          },
          "<"
        );
    }

    return () => {
      killed = true;
      clearInterval(flicker);
      intro.kill();
      crawl.kill();
      gctx.revert();
      state.v = 0;
    };
  }, [grid, setBooted]);

  if (gone) return null;

  return (
    <div className="loader" ref={root} aria-hidden>
      <div
        className="loader__tiles"
        ref={tilesRef}
        style={grid ? { gridTemplateColumns: `repeat(${grid.c}, 1fr)`, gridTemplateRows: `repeat(${grid.r}, 1fr)` } : undefined}
      >
        {grid && Array.from({ length: grid.c * grid.r }).map((_, i) => <i key={i} />)}
      </div>

      <div className="loader__ui">
        <div className="loader__top">
          <span>[ portfolio · {new Date().getFullYear() + 1} edition ]</span>
          <span>
            <i className="pulse" /> {profile.location}
          </span>
        </div>

        <div className="loader__center">
          <div className="loader__orbit">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" className="loader__track" />
              <circle cx="50" cy="50" r="46" className="loader__ring" ref={ring} />
              <circle cx="50" cy="50" r="38" className="loader__dash" />
            </svg>
            <span className="loader__pct">
              <span ref={num}>000</span>
              <small>%</small>
            </span>
          </div>
          <div className="loader__name display">
            <span ref={name}> </span>
          </div>
          <div className="loader__role">{profile.role}</div>
        </div>

        <div className="loader__bottom">
          <span>
            <span className="accent">›</span> <span ref={status}>booting</span>
          </span>
          <span className="loader__bar">
            <span />
          </span>
          <span>{profile.handle}</span>
        </div>
      </div>
      <div className="loader__flash" />
    </div>
  );
}
