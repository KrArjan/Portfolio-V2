"use client";

import { idle } from "@/lib/idle";
import { lite } from "@/lib/theme";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { scrambleTo } from "@/lib/scramble";
import { sfx } from "@/lib/sfx";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function SectionHead({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let split: SplitText | null = null;
    let ctx: gsap.Context | null = null;
    // queued: letter-splitting every title at once was the biggest main-thread block on load
    const cancel = idle(() => {
    ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 82%",
        once: true,
        onEnter: () => {
          if (tag.current) scrambleTo(tag.current, `${index} — ${label}`, { duration: 0.9, onTick: () => sfx.tick() });
        },
      });
      // characters flip up out of the floor, with a blur that sharpens as they land
      split = SplitText.create(root.current!.querySelectorAll(".shead__line"), { type: "chars", aria: "none" });
      const isLite = lite();
      const s = split;
      gsap.from(split.chars, {
        yPercent: 120,
        rotateX: isLite ? 0 : -95, // phones: 2D only (a 3D transform per letter = a GPU layer per letter)
        opacity: 0,
        filter: isLite ? "none" : "blur(10px)",
        // once landed, merge the letters back into plain text: no leftover per-letter layers
        onComplete: () => s.revert(),
        transformOrigin: "50% 100%",
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.025,
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
      // scrub: the title drifts sideways as it scrolls past (transform only: animating
      // letter-spacing re-lays-out the text on every scroll frame). Skipped on phones.
      if (!lite())
        gsap.fromTo(
          ".shead__title",
          { x: 0 },
          {
            x: 28,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom top", scrub: true },
          }
        );
      gsap.from(".shead__rule", {
        scaleX: 0,
        duration: 1.4,
        ease: "expo.inOut",
        scrollTrigger: { trigger: root.current, start: "top 85%" },
      });
    }, root);
    });
    return () => {
      cancel();
      ctx?.revert();
      split?.revert();
    };
  }, [index, label]);

  return (
    <div className="shead" ref={root}>
      <div className="shead__top">
        <span className="mono small accent" ref={tag}>
          {" "}
        </span>
        <div className="shead__rule" />
      </div>
      <h2 className="shead__title display skew-on-scroll">{title}</h2>
    </div>
  );
}

export function Line({ children }: { children: React.ReactNode }) {
  return (
    <span className="shead__mask">
      <span className="shead__line">{children}</span>
    </span>
  );
}
