"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import { lite } from "@/lib/theme";

const MARKS = ["◐", "◑", "◒", "◓"];
const ROW_A = profile.bands[0].flatMap((t) => [t, "✦"]);
const ROW_B = profile.bands[1].flatMap((t, i) => [t, MARKS[i % 4]]);

/** Two marquee rows whose speed + skew are driven by scroll velocity. */
export default function Marquee() {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let xa = 0,
      xb = 0,
      last = scrollY,
      vel = 0,
      raf = 0,
      wa = 1,
      wb = 1,
      onScreen = true;
    const flat = lite(); // no tilt on touch: it redraws both bands on every scrolled frame
    // measure once (and on resize), never inside the frame loop
    const measure = () => {
      wa = a.current!.scrollWidth / 2;
      wb = b.current!.scrollWidth / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(a.current!);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen && !raf) {
        last = scrollY;
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(wrap.current!);
    const loop = () => {
      if (!onScreen) {
        raf = 0;
        return;
      }
      const s = scrollY;
      vel += (s - last - vel) * 0.12;
      last = s;
      const boost = 1 + Math.min(Math.abs(vel) * 0.35, 12);
      const dir = vel < -0.2 ? -1 : 1;
      xa -= 0.6 * boost * dir;
      xb += 0.6 * boost * dir;
      if (xa < -wa) xa += wa;
      if (xa > 0) xa -= wa;
      if (xb > 0) xb -= wb;
      if (xb < -wb) xb += wb;
      const skew = Math.max(-10, Math.min(10, vel * 0.4));
      a.current!.style.transform = `translate3d(${xa}px,0,0)`;
      b.current!.style.transform = `translate3d(${xb}px,0,0)`;
      if (!flat) wrap.current!.style.setProperty("--skew", `${skew}deg`);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const row = (items: string[]) => [...items, ...items, ...items, ...items];

  return (
    <div className="marquee" ref={wrap} aria-hidden>
      <div className="marquee__band marquee__band--a">
        <div className="marquee__track display" ref={a}>
          {row(ROW_A).map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
      <div className="marquee__band marquee__band--b">
        <div className="marquee__track mono" ref={b}>
          {row(ROW_B).map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
