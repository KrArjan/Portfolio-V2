"use client";

import { idle } from "@/lib/idle";
import { sfx } from "@/lib/sfx";
import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useExperience } from "./Experience";
import { accentRGB, lite, rgba } from "@/lib/theme";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned "fly-through" moment: giant type scales up around the hole of the
 * "O" until you pass through it, while hyperspace streaks rush past.
 */
export default function ZoomThrough() {
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const hole = useRef<HTMLSpanElement>(null);
  const { lenis } = useExperience();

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
    // queued (one task each, in page order so pins still measure correctly)
    let mm: gsap.MatchMedia | null = null;
    const cancel = idle(() => {
      const m = gsap.matchMedia();
      mm = m;
      m.add("(prefers-reduced-motion: no-preference)", () => {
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
        // touch: the zoom simply follows the finger. Taking over the scroll fights the phone's own momentum,
        // and a smaller zoom on the GPU avoids redrawing giant type every frame
        const touch = lite();

        const html = document.documentElement;
        let auto = false;
      const rewinding = (on: boolean) => root.current?.classList.toggle("is-rewinding", on);
        // a committed, ~1s cinematic: once you push in it plays through on its own,
        // push back and it rewinds — it can never sit half-way (no frozen giant "O", no stuck sound)
        const play = (to: number, dur: number) => {
          const l = lenis.current;
          if (!l || auto) return;
          auto = true;
          l.scrollTo(to, {
            duration: dur,
            lock: true,
            force: true,
            easing: (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
            onComplete: () => {
              auto = false;
            },
          });
        };
        const tl = gsap.timeline({
          scrollTrigger: {
            // held in place by CSS (position: sticky in a taller track), not by a JS pin:
            // swapping to position: fixed counted as a full-screen layout shift
            trigger: track.current,
            start: "top top",
            end: () => `+=${track.current!.offsetHeight - root.current!.offsetHeight}`,
            scrub: touch ? 0.15 : 0.35,
            onRefresh: () => gsap.set(t, { transformOrigin: origin() }),
            onEnter: () => {
              sfx.warpStart();
              rewinding(false);
            },
            // coming back up from Work: the text is at 80x scale here. Redrawing type that big is
            // what stuttered, so keep it hidden while it shrinks and fade it in once it's ~normal size
            onEnterBack: () => {
              sfx.warpStart();
              if (!touch) rewinding(true);
            },
            onUpdate: (self) => {
              sfx.warpSet(self.progress, Math.abs(self.getVelocity()));
              if (self.progress < 0.2) rewinding(false);
              // Work covers underneath can't be seen yet: let them idle
              // (also while rewinding upward: the covers are about to be hidden anyway)
              html.classList.toggle("zt-busy", self.isActive && (self.progress < 0.85 || self.direction < 0));
              if (auto || touch) return;
              if (self.direction > 0 && self.progress > 0.02 && self.progress < 0.95) play(self.end + 2, 1.15);
              else if (self.direction < 0 && self.progress < 0.98 && self.progress > 0.05) play(self.start - 2, 0.8);
            },
            onLeave: () => {
              sfx.warpStop(true);
              html.classList.remove("zt-busy");
            },
            onLeaveBack: () => {
              rewinding(false);
              sfx.warpStop();
              html.classList.remove("zt-busy");
            },
          },
        });
        tl.fromTo(".zt__kicker", { opacity: 1, y: 0 }, { opacity: 0, y: -40, duration: 0.15 }, 0)
          // the deep dive: accelerate straight into the hole of the O
          .fromTo(t, { scale: 1 }, { scale: touch ? 16 : 80, force3D: touch || "auto", ease: "power3.in", duration: 1 }, 0)
          .fromTo(
            gsap.utils.toArray<HTMLElement>(".zt__streak").filter((_, i) => !touch || i % 3 === 0),
            { scaleX: 0, opacity: 0, x: 0 },
            { scaleX: 1, opacity: (i, el) => Number((el as HTMLElement).dataset.o), x: "60vmax", ease: "power2.in", duration: 0.8, stagger: { each: 0.003, from: "random" } },
            0.05
          )
          .to(".zt__corner", { opacity: 0, scale: 1.6, duration: 0.3 }, 0)
          // inside the O: the layer turns see-through and Work is right behind it
          .fromTo(".zt__bg", { opacity: 1 }, { opacity: 0, duration: 0.14, ease: "none" }, 0.84)
          .to([t, ".zt__streaks"], { opacity: 0, duration: 0.1, ease: "none" }, 0.88)
          .set(root.current, { visibility: "hidden" }, 0.999);
        // the glow fades smoothly as it scales (a scaled blur is expensive and reads as mush); phones have no glow
        if (!touch)
          tl.fromTo(".zt__text span", { textShadow: `0 0 40px ${rgba(accentRGB(), 0.45)}` }, { textShadow: `0 0 0px ${rgba(accentRGB(), 0)}`, duration: 0.2, ease: "none" }, 0);
      });
    });
    return () => {
      cancel();
      mm?.revert();
    };
  }, []);

  return (
    <div className="zt-track" ref={track}>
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
      <div className="zt__textwrap">
        <div className="zt__text display" ref={text}>
          THE W<span ref={hole}>O</span>RK
        </div>
      </div>
    </section>
    </div>
  );
}
