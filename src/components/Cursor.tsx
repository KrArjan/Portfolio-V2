"use client";

import { useEffect, useRef } from "react";
import { accentRGB, rgba } from "@/lib/theme";

const TAIL_MS = 150; // how long the comet's tail takes to catch up

/** Catmull-Rom position and slope between b and c */
const spline = (a: number, b: number, c: number, d: number, u: number) => [
  0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u),
  0.5 * (c - a + 2 * (2 * a - 5 * b + 4 * c - d) * u + 3 * (3 * b - a - 3 * c + d) * u * u),
];

/** A slim four-point spark with a fine comet tail; it turns and grows over anything clickable. */
export default function Cursor() {
  const head = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("has-cursor");
    const h = head.current!;
    const cv = canvas.current!;
    const g = cv.getContext("2d")!;
    const accent = accentRGB();
    const tail: { x: number; y: number; t: number }[] = [];
    let raf = 0;
    let dirty: [number, number, number, number] | null = null;

    const size = () => {
      cv.width = innerWidth;
      cv.height = innerHeight;
      dirty = null;
    };
    size();

    // only runs while there is a tail, and only clears the area it drew
    const draw = (now: number) => {
      raf = 0;
      if (dirty) g.clearRect(...dirty);
      dirty = null;
      while (tail.length && now - tail[0].t > TAIL_MS) tail.shift();
      if (tail.length < 2) {
        if (tail.length) raf = requestAnimationFrame(draw);
        return;
      }
      // one tapered ribbon along a smoothed curve, ending just short of the dot
      const tip = tail[tail.length - 1];
      const left: number[][] = [];
      const right: number[][] = [];
      let x0 = Infinity,
        y0 = Infinity,
        x1 = -Infinity,
        y1 = -Infinity;
      for (let i = 0; i < tail.length - 1; i++) {
        const p0 = tail[Math.max(0, i - 1)];
        const p1 = tail[i];
        const p2 = tail[i + 1];
        const p3 = tail[Math.min(tail.length - 1, i + 2)];
        const cuts = Math.min(8, Math.ceil(Math.hypot(p2.x - p1.x, p2.y - p1.y) / 5));
        for (let c = 0; c < cuts; c++) {
          const u = c / cuts;
          const [x, dx] = spline(p0.x, p1.x, p2.x, p3.x, u);
          const [y, dy] = spline(p0.y, p1.y, p2.y, p3.y, u);
          if (Math.hypot(tip.x - x, tip.y - y) < 4) continue;
          const age = Math.min(1, (now - p1.t - (p2.t - p1.t) * u) / TAIL_MS);
          const half = 0.1 + (1 - age) * 1.4;
          const len = Math.hypot(dx, dy) || 1;
          left.push([x - (dy / len) * half, y + (dx / len) * half]);
          right.push([x + (dy / len) * half, y - (dx / len) * half]);
          x0 = Math.min(x0, x);
          y0 = Math.min(y0, y);
          x1 = Math.max(x1, x);
          y1 = Math.max(y1, y);
        }
      }
      if (left.length > 1) {
        const fade = g.createLinearGradient(left[0][0], left[0][1], tip.x, tip.y);
        fade.addColorStop(0, rgba(accent, 0));
        fade.addColorStop(1, rgba(accent, 0.85));
        g.fillStyle = fade;
        g.beginPath();
        for (const [x, y] of left) g.lineTo(x, y);
        for (let i = right.length - 1; i >= 0; i--) g.lineTo(right[i][0], right[i][1]);
        g.closePath();
        g.fill();
        dirty = [Math.floor(x0 - 8), Math.floor(y0 - 8), Math.ceil(x1 - x0 + 18), Math.ceil(y1 - y0 + 18)];
      }
      raf = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      h.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (calm) return;
      // coalesced events keep fast curves round instead of cutting corners
      const now = performance.now();
      const all = e.getCoalescedEvents?.() ?? [];
      for (const p of all.length ? all : [e]) tail.push({ x: p.clientX, y: p.clientY, t: now });
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const over = (e: PointerEvent) => {
      const on = (e.target as Element).closest("a, button, [data-sfx], input, textarea");
      h.classList.toggle("is-over", !!on);
    };
    const leave = () => (h.style.opacity = "0");
    const enter = () => (h.style.opacity = "");

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    window.addEventListener("resize", size);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("resize", size);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <>
      <canvas className="cursor-tail" ref={canvas} aria-hidden />
      <div className="cursor" ref={head} aria-hidden>
        <svg className="cursor__spark" viewBox="-10 -10 20 20">
          <path d="M0-10Q.9-.9 10 0 .9 .9 0 10-.9 .9-10 0-.9-.9 0-10Z" />
        </svg>
      </div>
    </>
  );
}
