"use client";

import avatar from "@/assets/avatar.webp";
import { idle } from "@/lib/idle";
import { useCallback, useEffect, useRef, useState } from "react";
import { sfx, type SoundState } from "@/lib/sfx";
import { profile } from "@/data/profile";
import { useExperience } from "./Experience";
import Icon, { type IconName } from "./Icons";

const LINKS: { id: string; label: string; icon: IconName }[] = [
  { id: "#about", label: "About", icon: "navAbout" },
  { id: "#work", label: "Work", icon: "navWork" },
  { id: "#stack", label: "Stack", icon: "navStack" },
  { id: "#log", label: "Experience", icon: "navLog" },
  { id: "#contact", label: "Contact", icon: "navContact" },
];

/**
 * Transforming navbar: a full-width bar at the top of the page that
 * morphs into a floating glass capsule (with a scroll-progress line) once you scroll.
 */
export default function Nav() {
  const { go, booted } = useExperience();
  const [{ on, waiting }, setSound] = useState<SoundState>({ on: false, waiting: false });
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  useEffect(() => sfx.subscribe(setSound), []);

  // transition sounds: bar ⇄ capsule morph, menu open/close
  const firstMorph = useRef(true);
  useEffect(() => {
    if (firstMorph.current) {
      firstMorph.current = false;
      return;
    }
    sfx.morph(compact);
  }, [compact]);
  const firstMenu = useRef(true);
  useEffect(() => {
    if (firstMenu.current) {
      firstMenu.current = false;
      return;
    }
    sfx.menu(open);
  }, [open]);

  useEffect(() => {
    // Intl formatter construction is surprisingly slow: build it after the page starts
    let id = 0;
    const cancel = idle(() => {
      const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone });
      const t = () => setTime(fmt.format(new Date()));
      t();
      id = window.setInterval(t, 10000);
    });
    return () => {
      cancel();
      clearInterval(id);
    };
  }, []);

  // morph + hide-on-fast-scroll-down + progress
  useEffect(() => {
    let last = scrollY;
    // page height cached (reading scrollHeight inside a scroll handler forces layout every frame)
    let maxScroll = 1;
    const measure = () => (maxScroll = document.documentElement.scrollHeight - innerHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    const onScroll = () => {
      const y = scrollY;
      setCompact(y > 60);
      const dy = y - last;
      if (dy > 12 && y > 600) setHidden(true);
      else if (dy < -6) setHidden(false);
      last = y;
      bar.current?.style.setProperty("--p", String(maxScroll > 0 ? Math.min(1, y / maxScroll) : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);

  // which section is on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "top" ? null : `#${e.target.id}`);
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["#top", ...LINKS.map((l) => l.id)].forEach((id) => {
      const el = document.querySelector(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // sliding highlight: follows hover, rests on the active section
  const place = useCallback(() => {
    const target = hovered ?? active;
    const p = pill.current;
    const wrap = linksRef.current;
    if (!p || !wrap) return;
    const btn = target ? wrap.querySelector<HTMLElement>(`[data-id="${target}"]`) : null;
    if (!btn) {
      p.style.opacity = "0";
      return;
    }
    p.style.opacity = "1";
    p.style.width = `${btn.offsetWidth}px`;
    p.style.transform = `translateX(${btn.offsetLeft}px)`;
  }, [hovered, active]);
  useEffect(() => {
    place();
    // re-measure while the bar is morphing
    const t1 = setTimeout(place, 350);
    const t2 = setTimeout(place, 800);
    window.addEventListener("resize", place);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("resize", place);
    };
  }, [place, compact]);

  const nav = (id: string, label: string) => {
    setOpen(false);
    go(id, label);
  };

  return (
    <>
      <header className={`nav ${compact ? "is-compact" : ""} ${hidden && !open ? "is-hidden" : ""}`}>
        <div className="nav__bar" ref={bar}>
          <button className="nav__logo" onClick={() => go("#top", "Home")} aria-label={`${profile.firstName} ${profile.lastName} ${profile.role}, back to top`}>
            <img className="nav__mark" src={avatar.src} alt="" width={40} height={40} />
            <span className="nav__who">
              <span className="nav__name">
                {profile.firstName} {profile.lastName}
              </span>
              <span className="nav__role">{profile.role}</span>
            </span>
          </button>

          <nav className="nav__links" aria-label="Sections" ref={linksRef} onPointerLeave={() => setHovered(null)}>
            <span className="nav__pill" ref={pill} aria-hidden />
            {LINKS.map((l) => (
              <button
                key={l.id}
                data-id={l.id}
                aria-label={l.label} // medium widths show only the icon
                className={`nav__link ${active === l.id ? "is-active" : ""}`}
                onPointerEnter={() => setHovered(l.id)}
                onClick={() => nav(l.id, l.label)}
              >
                <Icon name={l.icon} size={15} />
                <span>{l.label}</span>
              </button>
            ))}
          </nav>

          <div className="nav__right">
            <span className="nav__time">
              <i className={`pulse ${profile.available ? "" : "off"}`} />
              {time} {profile.clockLabel}
            </span>
            <button
              className={`nav__icon ${on ? "is-on" : ""}`}
              onClick={() => sfx.toggle()}
              aria-label={on ? "Mute sound effects" : "Turn on sound effects"}
              aria-describedby={waiting ? "sound-hint" : undefined}
            >
              <Icon name={on ? "soundOn" : "soundOff"} size={17} />
            </button>
            <button className="nav__cta" onClick={() => go("#contact", "Contact")}>
              <span>Let&apos;s talk</span>
              <Icon name="arrow" size={14} />
            </button>
            <button className={`nav__burger ${open ? "is-open" : ""}`} onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
              <span />
              <span />
            </button>
          </div>
          <span className="nav__progress" aria-hidden />
        </div>
      </header>
      {/* the browser is holding sound back until a click: say so instead of staying silent */}
      <p id="sound-hint" className={`sound-hint mono ${booted && waiting ? "is-in" : ""}`} aria-hidden={!waiting}>
        <Icon name="soundOff" size={15} />
        <span className="sound-hint__mouse">Click</span>
        <span className="sound-hint__touch">Tap</span> anywhere for sound
      </p>

      <nav className={`menu ${open ? "is-open" : ""}`} aria-label="Menu">
        {LINKS.map((l, i) => (
          <button
            className="menu__item"
            key={l.id}
            onClick={() => nav(l.id, l.label)}
            style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
          >
            <Icon name={l.icon} size={22} />
            {l.label}
            <span className="menu__num">0{i + 1}</span>
          </button>
        ))}
        <div className="iconrow menu__icons">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
              <Icon name={s.icon} size={18} />
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
