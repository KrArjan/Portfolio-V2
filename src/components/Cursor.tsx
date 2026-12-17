"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.documentElement.classList.add("has-cursor");
    const d = dot.current!;
    const r = ring.current!;
    const xd = gsap.quickTo(d, "x", { duration: 0.08, ease: "power3" });
    const yd = gsap.quickTo(d, "y", { duration: 0.08, ease: "power3" });
    const xr = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" });
    const yr = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });

    let lastX = 0;
    let lastY = 0;
    const move = (e: PointerEvent) => {
      xd(e.clientX);
      yd(e.clientY);
      xr(e.clientX);
      yr(e.clientY);
      // stretch the ring along the direction of travel
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const v = Math.min(Math.hypot(dx, dy) / 40, 0.5);
      const a = (Math.atan2(dy, dx) * 180) / Math.PI;
      gsap.to(r.firstElementChild, {
        rotate: a,
        scaleX: 1 + v,
        scaleY: 1 - v * 0.5,
        duration: 0.3,
        overwrite: true,
      });
    };

    const over = (e: PointerEvent) => {
      const t = e.target as Element;
      const c = t.closest<HTMLElement>("[data-cursor]");
      const i = t.closest("a, button, [data-sfx], input, textarea");
      if (c) {
        r.dataset.state = "label";
        if (label.current) label.current.textContent = c.dataset.cursor || "";
      } else if (i) {
        r.dataset.state = "hover";
      } else {
        r.dataset.state = "";
      }
    };
    const down = () => r.classList.add("is-down");
    const up = () => r.classList.remove("is-down");
    const leave = () => gsap.to([d, r], { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to([d, r], { autoAlpha: 1, duration: 0.2 });

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden>
        <div className="cursor-ring__shape" />
        <span className="cursor-ring__label mono" ref={label} />
      </div>
      <div className="cursor-dot" ref={dot} aria-hidden />
    </>
  );
}
