"use client";

import { useEffect, useRef } from "react";

/**
 * Generative cover art: a halftone interference pattern from two moving
 * wave sources. Every project gets its own hue + seed. Follows the cursor.
 */
export default function ProjectArt({ hue, seed }: { hue: number; seed: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    let w = 0,
      h = 0,
      raf = 0,
      visible = false,
      hover = 0,
      hoverT = 0;
    const m = { x: 0.5, y: 0.5 };
    const paths: Path2D[] = [];

    const resize = () => {
      const dpr = 1; // dot art reads the same at 1x and costs a quarter of the pixels
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);

    const parent = c.parentElement!;
    const enter = () => (hoverT = 1);
    const leave = () => (hoverT = 0);
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      m.x = (e.clientX - r.left) / r.width;
      m.y = (e.clientY - r.top) / r.height;
    };
    parent.addEventListener("pointerenter", enter);
    parent.addEventListener("pointerleave", leave);
    parent.addEventListener("pointermove", move);

    const draw = (time: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || !w) return;
      hover += (hoverT - hover) * 0.06;
      const t = time / 1000 * (0.6 + hover * 1.2) + seed * 10;
      ctx.fillStyle = `hsl(${hue} 30% 6%)`;
      ctx.fillRect(0, 0, w, h);

      const s1x = w * (0.5 + 0.3 * Math.sin(t * 0.4 + seed));
      const s1y = h * (0.5 + 0.3 * Math.cos(t * 0.33 + seed * 2));
      const s2x = w * (m.x * hover + (0.5 + 0.3 * Math.cos(t * 0.27)) * (1 - hover));
      const s2y = h * (m.y * hover + (0.5 + 0.3 * Math.sin(t * 0.36)) * (1 - hover));
      const cell = w < 400 ? 9 : 11;
      const freq = 0.045 + (seed % 3) * 0.01;

      // bucket dots by brightness: one path + one fill per bucket instead of one per dot
      const B = 12;
      for (let k = 0; k < B; k++) paths[k] = new Path2D();
      for (let y = cell / 2; y < h; y += cell) {
        for (let x = cell / 2; x < w; x += cell) {
          const d1 = Math.hypot(x - s1x, y - s1y);
          const d2 = Math.hypot(x - s2x, y - s2y);
          const v = (Math.sin(d1 * freq - t * 2) + Math.sin(d2 * freq - t * 2.4)) * 0.25 + 0.5;
          const r = v * v * cell * 0.55;
          if (r < 0.4) continue;
          const p = paths[Math.min(B - 1, (v * B) | 0)];
          p.moveTo(x + r, y);
          p.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      for (let k = 0; k < B; k++) {
        const v = (k + 0.5) / B;
        ctx.fillStyle = `hsl(${(hue + v * 40) % 360} ${60 + hover * 30}% ${35 + v * 30 + hover * 10}%)`;
        ctx.fill(paths[k]);
      }
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      parent.removeEventListener("pointerenter", enter);
      parent.removeEventListener("pointerleave", leave);
      parent.removeEventListener("pointermove", move);
    };
  }, [hue, seed]);

  return <canvas className="art" ref={ref} aria-hidden />;
}
