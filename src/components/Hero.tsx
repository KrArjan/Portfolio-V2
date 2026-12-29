"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { profile } from "@/data/profile";
import { scrambleTo } from "@/lib/scramble";
import { useExperience } from "./Experience";
import DotField from "./DotField";
import Icon from "./Icons";
import { lite } from "@/lib/theme";
import Lanyard from "./Lanyard";

const WORDS = profile.builds;
const LONGEST = Math.max(...WORDS.map((w) => w.length));

function Word({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`hero__word ${className ?? ""}`}>
      {text.split("").map((c, i) => (
        <span className="hero__char-mask" key={i}>
          <span className="hero__char">{c}</span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { booted, go } = useExperience();
  const root = useRef<HTMLElement>(null);
  const rotator = useRef<HTMLSpanElement>(null);

  // intro
  useEffect(() => {
    if (!booted) return;
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ delay: 0.15 });
    tl.from(q(".dot-field"), { autoAlpha: 0, duration: 1.6, ease: "power2.out" })
      .from(
        q(".hero__char"),
        { yPercent: 120, rotateX: -80, duration: 1.2, ease: "expo.out", stagger: 0.035 },
        0.1
      )
      .from(q(".hero__fade"), { y: 30, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.08 }, 0.5)
      .from(q(".hero__rule"), { scaleX: 0, duration: 1.4, ease: "expo.inOut" }, 0.3);
    return () => {
      tl.kill();
    };
  }, [booted]);

  // variable-weight letters that react to the cursor (a finger is scrolling, not pointing)
  useEffect(() => {
    if (lite()) return;
    const chars = Array.from(root.current!.querySelectorAll<HTMLElement>(".hero__char"));
    // letter centres in PAGE coordinates: measured once (and on resize), never on scroll —
    // measuring every letter on every scroll event forced a layout per frame
    let rects: { cx: number; cy: number }[] = [];
    const measure = () =>
      (rects = chars.map((c) => {
        const r = c.getBoundingClientRect();
        return { cx: r.left + r.width / 2 + scrollX, cy: r.top + r.height / 2 + scrollY };
      }));
    measure();
    const mx = { x: -999, y: -999 };
    let raf = 0;
    const tick = () => {
      chars.forEach((c, i) => {
        const r = rects[i];
        if (!r) return;
        const d = Math.hypot(mx.x + scrollX - r.cx, mx.y + scrollY - r.cy);
        const k = Math.max(0, 1 - d / 260);
        c.style.fontVariationSettings = `"wght" ${300 + k * 500}`;
        c.style.setProperty("--lift", `${-k * 10}px`);
      });
      raf = 0;
    };
    const move = (e: PointerEvent) => {
      mx.x = e.clientX;
      mx.y = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("resize", measure);
    const id = setTimeout(measure, 2500);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", measure);
      clearTimeout(id);
    };
  }, []);

  // rotating scrambled word
  useEffect(() => {
    if (!booted) return;
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % WORDS.length;
      if (rotator.current) scrambleTo(rotator.current, WORDS[i], { duration: 0.7 });
    }, 2600);
    return () => clearInterval(id);
  }, [booted]);

  // parallax out on scroll. Not on touch: phones scroll ahead of scripts, so moving the text here made it shake
  useEffect(() => {
    if (lite()) return;
    const ctx = gsap.context(() => {
      gsap.to(".hero__content", {
        yPercent: -18,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" ref={root}>
      <DotField />
      <div className="hero__content">
        <div className="hero__meta mono small">
          <span className="hero__fade">[ PORTFOLIO — 2K27 ]</span>
          <span className="hero__fade">
            <i className={`pulse ${profile.available ? "" : "off"}`} />
            {profile.available ? "Open to new work" : "Currently booked"}
          </span>
        </div>

        <h1 className="hero__title display" aria-label={`${profile.firstName} ${profile.lastName}`}>
          <Word text={profile.firstName} />
          <Word text={profile.lastName} className="hero__word--out" />
        </h1>

        <div className="hero__rule" />

        <div className="hero__bottom">
          <p className="hero__lede hero__fade">
            {profile.role} who builds <span className="accent hero__rotator" style={{ "--n": LONGEST } as React.CSSProperties} ref={rotator}>{WORDS[0]}</span>
            <br />
            <span className="dim">{profile.tagline}</span>
          </p>
          <div className="hero__ctas hero__fade">
            <button className="btn btn--solid" onClick={() => go("#work", "Work")}>
              <span className="btn__dot" /> See the work
            </button>
            <button className="btn btn--ghost" onClick={() => go("#contact", "Contact")}>
              Get in touch
            </button>
          </div>
        </div>

        <div className="hero__foot hero__fade">
          <div className="iconrow">
            {profile.socials.slice(0, 5).map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                <Icon name={s.icon} size={17} />
              </a>
            ))}
          </div>
          <div className="hero__scroll mono small">
            <span className="hero__scroll-line" /> scroll
          </div>
        </div>
      </div>
      <Lanyard start={booted} />
    </section>
  );
}
