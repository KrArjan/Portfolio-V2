"use client";

import { useEffect, useRef } from "react";

/**
 * Generative cover art: a halftone interference pattern from two moving
 * wave sources. Every project gets its own hue + seed. Follows the cursor.
 */
let instance = 0;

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
    // reused every frame (no garbage → no GC hitches on long sessions)
    let dotX = new Float32Array(0),
      dotY = new Float32Array(0),
      dotR = new Float32Array(0),
      dotB = new Uint8Array(0);
    const B = 12;
    const html = document.documentElement;
    // covers draw on alternating frames (half per frame) instead of all on the same frame
    let tick = instance++ & 1;
    const bg = `hsl(${hue} 30% 6%)`;
    let styles: string[] = [];
    let stylesHover = -1;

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
      // hidden under the zoom-through, or every other frame: the slow drift reads the same at 30fps
      if (html.classList.contains("zt-busy") || (tick++ & 1)) return;
      hover += (hoverT - hover) * 0.06;
      const t = time / 1000 * (0.6 + hover * 1.2) + seed * 10;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const s1x = w * (0.5 + 0.3 * Math.sin(t * 0.4 + seed));
      const s1y = h * (0.5 + 0.3 * Math.cos(t * 0.33 + seed * 2));
      const s2x = w * (m.x * hover + (0.5 + 0.3 * Math.cos(t * 0.27)) * (1 - hover));
      const s2y = h * (m.y * hover + (0.5 + 0.3 * Math.sin(t * 0.36)) * (1 - hover));
      const cell = w < 400 ? 9 : 11;
      const freq = 0.045 + (seed % 3) * 0.01;

      // bucket dots by brightness: one path + one fill per bucket instead of one per dot
      const cap = Math.ceil(w / cell + 1) * Math.ceil(h / cell + 1);
      if (dotX.length < cap) {
        dotX = new Float32Array(cap);
        dotY = new Float32Array(cap);
        dotR = new Float32Array(cap);
        dotB = new Uint8Array(cap);
      }
      let n = 0;
      for (let y = cell / 2; y < h; y += cell) {
        for (let x = cell / 2; x < w; x += cell) {
          const d1 = Math.hypot(x - s1x, y - s1y);
          const d2 = Math.hypot(x - s2x, y - s2y);
          const v = (Math.sin(d1 * freq - t * 2) + Math.sin(d2 * freq - t * 2.4)) * 0.25 + 0.5;
          const r = v * v * cell * 0.55;
          if (r < 0.4) continue;
          dotX[n] = x;
          dotY[n] = y;
          dotR[n] = r;
          dotB[n] = Math.min(B - 1, (v * B) | 0);
          n++;
        }
      }
      // colour strings only rebuilt when the hover glow actually changes
      const hq = Math.round(hover * 20);
      if (hq !== stylesHover) {
        stylesHover = hq;
        const hv = hq / 20;
        styles = Array.from({ length: B }, (_, k) => {
          const v = (k + 0.5) / B;
          return `hsl(${(hue + v * 40) % 360} ${60 + hv * 30}% ${35 + v * 30 + hv * 10}%)`;
        });
      }
      for (let k = 0; k < B; k++) {
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          if (dotB[i] !== k) continue;
          ctx.moveTo(dotX[i] + dotR[i], dotY[i]);
          ctx.arc(dotX[i], dotY[i], dotR[i], 0, Math.PI * 2);
        }
        ctx.fillStyle = styles[k];
        ctx.fill();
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
