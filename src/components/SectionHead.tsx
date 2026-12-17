"use client";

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
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 82%",
        once: true,
        onEnter: () => {
          if (tag.current) scrambleTo(tag.current, `${index} — ${label}`, { duration: 0.9, onTick: () => sfx.tick() });
        },
      });
      // characters flip up out of the floor, with a blur that sharpens as they land
      split = SplitText.create(root.current!.querySelectorAll(".shead__line"), { type: "chars" });
      gsap.from(split.chars, {
        yPercent: 120,
        rotateX: -95,
        opacity: 0,
        filter: "blur(10px)",
        transformOrigin: "50% 100%",
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.025,
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
      // scrub: the whole title drifts and tracks wider as it scrolls past
      gsap.fromTo(
        ".shead__title",
        { letterSpacing: "-0.05em" },
        {
          letterSpacing: "-0.02em",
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
    return () => {
      ctx.revert();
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
