"use client";

import { sfx } from "@/lib/sfx";
import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned "fly-through" moment: giant type scales up around the hole of the
 * "O" until you pass through it, while hyperspace streaks rush past.
 */
export default function ZoomThrough() {
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const hole = useRef<HTMLSpanElement>(null);

  const streaks = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        a: (i / 70) * 360 + ((i * 37) % 11),
        d: 8 + ((i * 53) % 30),
        w: 40 + ((i * 29) % 160),
        o: 0.25 + ((i * 17) % 10) / 14,
      })),
    []
  );

  // created on mount (not after the intro) so pins are measured in page order
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const t = text.current!;
      const h = hole.current!;
      // zoom origin = centre of the O's counter
      const origin = () => {
        const tr = t.getBoundingClientRect();
        const hr = h.getBoundingClientRect();
        const x = hr.left - tr.left + hr.width / 2;
        const y = hr.top - tr.top + hr.height * 0.52;
        return `${x}px ${y}px`;
      };
      gsap.set(t, { transformOrigin: origin() });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=110%",
          pin: true,
          scrub: 0.6,
          onRefresh: () => gsap.set(t, { transformOrigin: origin() }),
          // warp riser: pitch climbs as you dive into the O, lands with an impact
          onEnter: () => sfx.warpStart(),
          onEnterBack: () => sfx.warpStart(),
          onUpdate: (self) => {
            sfx.warpSet(self.progress);
            // tell the Work covers underneath they can't be seen yet (they skip drawing)
            document.documentElement.classList.toggle("zt-busy", self.isActive && self.progress < 0.85);
          },
          onLeave: () => {
            sfx.warpStop(true);
            document.documentElement.classList.remove("zt-busy");
          },
          onLeaveBack: () => {
            sfx.warpStop();
            document.documentElement.classList.remove("zt-busy");
          },
        },
      });
      tl.fromTo(".zt__kicker", { opacity: 1, y: 0 }, { opacity: 0, y: -40, duration: 0.15 }, 0)
        .fromTo(t, { scale: 1 }, { scale: 48, ease: "power2.in", duration: 1 }, 0)
        // once we're inside the O, the whole layer turns see-through: Work is waiting right behind it
        .fromTo(".zt__bg", { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none" }, 0.88)
        .to([t, ".zt__streaks"], { opacity: 0, duration: 0.1, ease: "none" }, 0.9)
        .fromTo(
          ".zt__streak",
          { scaleX: 0, opacity: 0, x: 0 },
          { scaleX: 1, opacity: (i, el) => Number((el as HTMLElement).dataset.o), x: "60vmax", ease: "power2.in", duration: 0.85, stagger: { each: 0.004, from: "random" } },
          0.05
        )
        .to(".zt__corner", { opacity: 0, scale: 1.6, duration: 0.3 }, 0)
        // the glow is a huge blur once scaled up: drop it as soon as the dive starts
        .set(".zt__text span", { textShadow: "none" }, 0.08)
        // finished: take the giant (now invisible) layer out of compositing entirely
        .set(root.current, { visibility: "hidden" }, 0.999);
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="zt" ref={root} aria-label="Transition into selected work">
      <div className="zt__bg" aria-hidden />
      <div className="zt__streaks" aria-hidden>
        {streaks.map((s, i) => (
          <span key={i} className="zt__streak-arm" style={{ transform: `rotate(${s.a}deg)` }}>
            <span
              className="zt__streak"
              data-o={s.o}
              style={{ width: s.w, left: `${s.d}vmin` }}
            />
          </span>
        ))}
      </div>
      <span className="zt__corner zt__corner--tl mono small">scroll ↓</span>
      <span className="zt__corner zt__corner--br mono small">engage warp</span>
      <div className="zt__kicker mono small">now entering</div>
      <div className="zt__text display" ref={text}>
        THE W<span ref={hole}>O</span>RK
      </div>
    </section>
  );
}
