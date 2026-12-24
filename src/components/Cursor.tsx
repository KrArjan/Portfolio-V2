"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** A single dot that inverts whatever is behind it, plus a small text hint on [data-cursor] elements. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.documentElement.classList.add("has-cursor");
    const d = dot.current!;
    const x = gsap.quickTo(d, "x", { duration: 0.08, ease: "power3" });
    const y = gsap.quickTo(d, "y", { duration: 0.08, ease: "power3" });

    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element;
      // buttons and links already say what they do; hints are for the draggable card and project cards
      const c = t.closest<HTMLElement>("[data-cursor]:not(a, button)");
      if (c) {
        d.dataset.state = "label";
        if (label.current) label.current.textContent = c.dataset.cursor || "";
      } else {
        d.dataset.state = t.closest("a, button, [data-sfx], input, textarea") ? "hover" : "";
      }
    };
    const leave = () => gsap.to(d, { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to(d, { autoAlpha: 1, duration: 0.2 });

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <div className="cursor" ref={dot} aria-hidden>
      <span className="cursor__dot" />
      <span className="cursor__label mono" ref={label} />
    </div>
  );
}
