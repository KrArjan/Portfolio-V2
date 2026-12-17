"use client";

import { sfx } from "@/lib/sfx";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useExperience } from "./Experience";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Site-wide scroll reveals, driven by data attributes:
 *   data-reveal="lines"  → paragraph lines slide up out of masks
 *   data-reveal="fade"   → rise + un-blur
 *   data-reveal="clip"   → wipe open from the bottom
 *   data-reveal="stagger"→ children cascade in
 * Plus a velocity skew on anything with .skew-on-scroll.
 */
export default function Reveals() {
  const { booted } = useExperience();

  useEffect(() => {
    if (!booted) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const splits: SplitText[] = [];

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        const s = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "rline" });
        splits.push(s);
        gsap.from(s.lines, {
          yPercent: 110,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          filter: "blur(12px)",
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0% round 18px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 18px)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
        gsap.from(el.children, {
          y: 40,
          opacity: 0,
          rotateX: -40,
          duration: 1,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // Work-style 3D card reveal, scrubbed to scroll (reverses when scrolling back).
      // data-dir="left|right|up" picks the swing direction.
      gsap.utils.toArray<HTMLElement>('[data-reveal="card"]').forEach((el, i) => {
        const dir = el.dataset.dir || (i % 2 ? "right" : "left");
        const from =
          dir === "up"
            ? { rotateX: 35, rotateY: 0, y: 120 }
            : { rotateY: dir === "left" ? -28 : 28, rotateX: 6, y: 60 };
        gsap.fromTo(
          el,
          { ...from, scale: 0.86, opacity: 0.15, filter: "blur(6px)", transformPerspective: 1300, transformOrigin: dir === "right" ? "100% 50%" : dir === "left" ? "0% 50%" : "50% 100%" },
          {
            rotateX: 0,
            rotateY: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 98%", end: "top 58%", scrub: 0.8, onEnter: () => sfx.reveal(dir === "left" ? -0.6 : dir === "right" ? 0.6 : 0) },
          }
        );
      });

      // depth stack: children rise one after another from deep z, scrubbed
      gsap.utils.toArray<HTMLElement>('[data-reveal="depth"]').forEach((el) => {
        gsap.fromTo(
          el.children,
          { z: -400, rotateX: -50, opacity: 0, transformPerspective: 1000, transformOrigin: "50% 100%" },
          {
            z: 0,
            rotateX: 0,
            opacity: 1,
            ease: "power2.out",
            stagger: 0.12,
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: 0.8, onEnter: () => sfx.reveal() },
          }
        );
      });

      // velocity skew
      const skewers = gsap.utils.toArray<HTMLElement>(".skew-on-scroll");
      const setters = skewers.map((el) => gsap.quickTo(el, "skewY", { duration: 0.6, ease: "power3" }));
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-5, 5, self.getVelocity() / -350);
          setters.forEach((s) => s(v));
        },
      });
    });

    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
      splits.forEach((s) => s.revert());
    };
  }, [booted]);

  return null;
}
