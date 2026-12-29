"use client";

import { lite } from "@/lib/theme";
import { useEffect, useRef } from "react";
import { accentRGB, rgba } from "@/lib/theme";

/**
 * Calm interactive dot grid. Dots near the cursor swell, light up in the
 * accent colour and get gently pushed away; slow ripples pass through now and then.
 */
export default function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const acc = accentRGB();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0,
      h = 0,
      raf = 0,
      visible = true;
    let dots: { x: number; y: number; ox: number; oy: number; vx: number; vy: number }[] = [];
    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999 };
    const ripples: { x: number; y: number; t: number }[] = [];
    let nextRipple = 1500;
    const isLite = lite();
    let frame = 0;

    const build = () => {
      const dpr = isLite ? 1 : Math.min(devicePixelRatio, 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = w < 700 ? 24 : 30;
      dots = [];
      for (let y = gap / 2; y < h; y += gap)
        for (let x = gap / 2; x < w; x += gap) dots.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);

    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const leave = () => {
      mouse.x = mouse.y = -9999;
    };
    const click = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      if (e.clientY - r.top < h) ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: 0 });
    };
    // on touch the dots rest while the page scrolls, leaving the phone free to keep up
    let scrolled = -999;
    const onScroll = () => (scrolled = performance.now());
    if (isLite) window.addEventListener("scroll", onScroll, { passive: true });
    else window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", click);

    let last = performance.now();
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (isLite && (frame++ & 1)) return; // 30fps on phones
      const dt = Math.min(now - last, 50);
      last = now;
      if (!visible || now - scrolled < 150) return;
      mouse.sx += (mouse.x - mouse.sx) * 0.15;
      mouse.sy += (mouse.y - mouse.sy) * 0.15;
      if (mouse.x < -999) mouse.sx = mouse.sy = -9999;

      if (!reduce) {
        nextRipple -= dt;
        if (nextRipple < 0) {
          nextRipple = 3500 + Math.random() * 3000;
          ripples.push({ x: Math.random() * w, y: Math.random() * h, t: 0 });
        }
      }
      for (const r of ripples) r.t += dt;
      while (ripples.length && ripples[0].t > 4000) ripples.shift();

      ctx.clearRect(0, 0, w, h);
      // soft glow under the cursor
      if (mouse.sx > -999) {
        const g = ctx.createRadialGradient(mouse.sx, mouse.sy, 0, mouse.sx, mouse.sy, 260);
        g.addColorStop(0, rgba(acc, 0.09));
        g.addColorStop(1, rgba(acc, 0));
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      const R = 150;
      for (const d of dots) {
        const dx = d.x - mouse.sx;
        const dy = d.y - mouse.sy;
        const dist = Math.hypot(dx, dy);
        let k = 0;
        if (dist < R) {
          k = 1 - dist / R;
          const f = k * k * 1.6;
          d.vx += (dx / (dist || 1)) * f;
          d.vy += (dy / (dist || 1)) * f;
        }
        let rip = 0;
        for (const r of ripples) {
          const rd = Math.hypot(d.ox - r.x, d.oy - r.y);
          const front = r.t * 0.35;
          const band = Math.abs(rd - front);
          if (band < 40) rip = Math.max(rip, (1 - band / 40) * (1 - r.t / 4000));
        }
        d.vx += (d.ox - d.x) * 0.06;
        d.vy += (d.oy - d.y) * 0.06;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;

        const lit = Math.max(k, rip * 0.8);
        const size = 1.3 + lit * 2.2;
        ctx.fillStyle = lit > 0.05 ? rgba(acc, 0.25 + lit * 0.75) : "rgba(236,232,225,0.2)";
        ctx.fillRect(d.x - size / 2, d.y - size / 2, size, size);
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", click);
    };
  }, []);

  return <canvas className="dot-field" ref={ref} aria-hidden />;
}
