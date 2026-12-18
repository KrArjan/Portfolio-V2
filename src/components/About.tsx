"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { profile } from "@/data/profile";
import SectionHead, { Line } from "./SectionHead";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // the paragraph lights up top-to-bottom as you scroll: a shade over it slides away.
      // (the text itself always keeps its full colour, so it stays readable for assistive tech)
      gsap.fromTo(
        ".about__text",
        { "--sweep": 0 },
        {
          "--sweep": 1,
          ease: "none",
          scrollTrigger: { trigger: ".about__text", start: "top 75%", end: "bottom 45%", scrub: true },
        }
      );
      // counters
      gsap.utils.toArray<HTMLElement>(".stat__num").forEach((el) => {
        const end = Number(el.dataset.v);
        // years (e.g. 2021) count up from just below, not from 0
        const o = { v: end > 1000 ? end - 30 : 0 };
        gsap.to(o, {
          v: end,
          duration: 2,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => (el.textContent = String(Math.round(o.v))),
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section about" id="about" ref={root}>
      <SectionHead
        index="01"
        label="About"
        title={
          <>
            <Line>Code is my</Line>
            <Line>
              <em>instrument.</em>
            </Line>
          </>
        }
      />
      <div className="about__grid">
        <p className="about__text" data-reveal="card" data-dir="left">
          {profile.about.split(" ").map((w, i) => (
            <span className="about__w" key={i}>
              {w}{" "}
            </span>
          ))}
        </p>
        <aside className="about__side mono small" data-reveal="stagger">
          <div>
            <span className="dim">ROLE</span>
            {profile.role}
          </div>
          <div>
            <span className="dim">BASED</span>
            {profile.location}
          </div>
          <div>
            <span className="dim">STATUS</span>
            <span className="accent">{profile.available ? "Available" : "Booked"}</span>
          </div>
          <div>
            <span className="dim">MODE</span>
            {profile.mode}
          </div>
        </aside>
      </div>
      <div className="about__stats" data-reveal="depth">
        {profile.stats.map((s) => (
          <div className="stat" key={s.label} data-sfx>
            <div className="stat__value display">
              <span className="stat__num" data-v={s.value}>
                0
              </span>
              <span className="accent">{s.suffix}</span>
            </div>
            <div className="stat__label mono small dim">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
