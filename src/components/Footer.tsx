"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { profile, seo } from "@/data/profile";
import { useExperience } from "./Experience";
import Icon, { type IconName } from "./Icons";

const NAV: { id: string; label: string; icon: IconName }[] = [
  { id: "#about", label: "About", icon: "navAbout" },
  { id: "#work", label: "Work", icon: "navWork" },
  { id: "#stack", label: "Stack", icon: "navStack" },
  { id: "#log", label: "Experience", icon: "navLog" },
  { id: "#contact", label: "Contact", icon: "navContact" },
];

export default function Footer() {
  const { go } = useExperience();
  const root = useRef<HTMLElement>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: profile.timezone,
    });
    const t = () => setTime(fmt.format(new Date()));
    t();
    const id = setInterval(t, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // giant wordmark: letters rise from below as you reach the bottom
      gsap.fromTo(
        ".foot__char",
        { yPercent: 105 },
        {
          yPercent: 0,
          ease: "none",
          stagger: 0.06,
          scrollTrigger: { trigger: ".foot__mark", start: "top bottom", end: "bottom bottom", scrub: 1 },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const word = `${profile.firstName}${profile.lastName}`;

  return (
    <footer className="foot" ref={root}>
      <div className="foot__cta" data-reveal="card" data-dir="up">
        <div>
          <p className="foot__kicker">Got a project in mind?</p>
          <button className="foot__big display" onClick={() => go("#contact", "Contact")}>
            Let&apos;s build it <span className="foot__arrow"><Icon name="arrow" size={40} /></span>
          </button>
        </div>
        <button className="foot__top" onClick={() => go("#top", "Home")} aria-label="Back to top">
          <svg viewBox="0 0 120 120" className="foot__ring" aria-hidden>
            <defs>
              <path id="foot-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <text>
              <textPath href="#foot-circle">BACK TO TOP · BACK TO TOP · BACK TO TOP ·</textPath>
            </text>
          </svg>
          <Icon name="arrowUp" size={26} />
        </button>
      </div>

      <div className="foot__cols" data-reveal="depth">
        <div className="foot__col">
          <h3>Navigate</h3>
          {NAV.map((n) => (
            <button key={n.id} onClick={() => go(n.id, n.label)}>
              <Icon name={n.icon} size={15} /> {n.label}
            </button>
          ))}
          <a href="/about">
            <Icon name="arrow" size={15} /> Full profile
          </a>
        </div>
        <div className="foot__col">
          <h3>Elsewhere</h3>
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="me noreferrer">
              <Icon name={s.icon} size={15} /> {s.label}
              <Icon name="arrow" size={12} className="foot__ext" />
            </a>
          ))}
        </div>
        <div className="foot__col">
          <h3>Contact</h3>
          <a href={`mailto:${profile.email}`}>
            <Icon name="mail" size={15} /> {profile.email}
          </a>
          <span>
            <Icon name="pin" size={15} /> {profile.location}
          </span>
          <span>
            <Icon name="spark" size={15} /> {time} local
          </span>
        </div>
        <div className="foot__col foot__status">
          <h3>Status</h3>
          <div className="foot__badge">
            <i className={`pulse ${profile.available ? "" : "off"}`} />
            {profile.available ? "Available for new projects" : "Fully booked right now"}
          </div>
          <p>{profile.statusNote}</p>
        </div>
      </div>

      <div className="foot__mark display" role="img" aria-label={`${profile.firstName} ${profile.lastName}`}>
        {word.split("").map((c, i) => (
          <span className="foot__mask" key={i}>
            <span className="foot__char">{c}</span>
          </span>
        ))}
      </div>

      <div className="foot__base">
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}. All rights reserved.</span>
        <span>
          Built with Next.js · GSAP · Web Audio ·{" "}
          <a className="foot__source" href={seo.sourceCode} target="_blank" rel="noreferrer">
            Open-source portfolio template ↗
          </a>
        </span>
      </div>
    </footer>
  );
}
