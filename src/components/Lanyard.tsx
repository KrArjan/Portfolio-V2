"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { sfx } from "@/lib/sfx";
import { profile } from "@/data/profile";
import { accentRGB, rgba } from "@/lib/theme";

type P = { x: number; y: number; px: number; py: number };

const SEGMENTS = 16;

/**
 * Verlet-rope lanyard + holographic ID card.
 * Drag the card to throw it around, double-click to flip it.
 */
export default function Lanyard({ start }: { start: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const flipRef = useRef(0);

  const barcode = useMemo(() => {
    const s = profile.idNumber + profile.handle;
    return Array.from({ length: 46 }, (_, i) => {
      const c = s.charCodeAt(i % s.length);
      return ((c * (i + 7)) % 4) + 1;
    });
  }, []);

  useEffect(() => {
    gsap.to(flipRef, { current: flipped ? 180 : 0, duration: 0.9, ease: "elastic.out(1, 0.6)" });
  }, [flipped]);

  useEffect(() => {
    if (!start) return;
    const el = wrap.current!;
    const cv = canvas.current!;
    const cd = card.current!;
    const ctx = cv.getContext("2d")!;
    const acc = accentRGB();
    let w = 0,
      h = 0,
      dpr = 1,
      seg = 22,
      scale = 1,
      raf = 0;

    const pts: P[] = [];
    const anchor = { x: 0, y: -20 };

    const layout = () => {
      dpr = Math.min(devicePixelRatio, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      anchor.x = w * 0.5;
      scale = w < 600 ? 0.74 : 1;
      seg = Math.max(10, (h * (w < 600 ? 0.3 : 0.42)) / SEGMENTS);
    };
    layout();

    // drop the card in from above, with a sideways swing
    for (let i = 0; i <= SEGMENTS; i++) {
      const x = anchor.x + i * 9;
      const y = anchor.y - (SEGMENTS - i) * 4 - 260;
      pts.push({ x, y, px: x - 6, py: y });
    }

    const ro = new ResizeObserver(layout);
    ro.observe(el);

    // ── dragging ───────────────────────────────────
    const drag = { on: false, x: 0, y: 0, ox: 0, oy: 0, lastSpeed: 0 };
    const local = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const down = (e: PointerEvent) => {
      e.preventDefault();
      const p = local(e);
      const end = pts[SEGMENTS];
      drag.on = true;
      drag.ox = end.x - p.x;
      drag.oy = end.y - p.y;
      drag.x = p.x;
      drag.y = p.y;
      cd.setPointerCapture(e.pointerId);
      cd.classList.add("is-grabbed");
      sfx.grab();
    };
    const move = (e: PointerEvent) => {
      if (!drag.on) return;
      const p = local(e);
      drag.x = p.x;
      drag.y = p.y;
    };
    const up = () => {
      if (!drag.on) return;
      drag.on = false;
      cd.classList.remove("is-grabbed");
      sfx.release();
    };
    cd.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);

    let angle = 0;
    let angVel = 0;
    let lastClink = 0;

    // fixed 60Hz physics so it behaves the same at any frame rate
    const simulate = () => {
      const g = 0.55;
      // integrate
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i];
        const vx = (p.x - p.px) * 0.985;
        const vy = (p.y - p.py) * 0.985;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + g;
      }
      pts[0].x = anchor.x;
      pts[0].y = anchor.y;
      if (drag.on) {
        const end = pts[SEGMENTS];
        end.x += (drag.x + drag.ox - end.x) * 0.5;
        end.y += (drag.y + drag.oy - end.y) * 0.5;
      }
      // constraints
      for (let k = 0; k < 24; k++) {
        for (let i = 0; i < SEGMENTS; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.0001;
          const diff = (d - seg) / d;
          if (i === 0) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
        pts[0].x = anchor.x;
        pts[0].y = anchor.y;
      }
      // keep inside the box
      for (const p of pts) {
        if (p.x < 30) p.x = 30;
        if (p.x > w - 30) p.x = w - 30;
        if (p.y > h - 40) p.y = h - 40;
      }
      const floor = h - 372 * scale - 10;
      if (pts[SEGMENTS].y > floor) pts[SEGMENTS].y = floor;
    };

    const STEP = 1000 / 60;
    let last = performance.now();
    let accum = 0;
    let onScreen = true;
    const vis = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    });
    vis.observe(el);
    const step = (now: number) => {
      if (!onScreen) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(step);
      accum += Math.min(now - last, 3000);
      last = now;
      let n = 0;
      while (accum >= STEP && n < 200) {
        simulate();
        accum -= STEP;
        n++;
      }
      if (n === 200) accum = 0;

      // ── draw strap ─────────────────────────────
      ctx.clearRect(0, 0, w, h);
      const path = () => {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length - 1; i++) {
          const mx = (pts[i].x + pts[i + 1].x) / 2;
          const my = (pts[i].y + pts[i + 1].y) / 2;
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x, last.y);
      };
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      path();
      ctx.strokeStyle = "#1a1a1f";
      ctx.lineWidth = 20;
      ctx.stroke();
      path();
      ctx.strokeStyle = rgba(acc, 1);
      ctx.lineWidth = 16;
      ctx.stroke();
      path();
      ctx.setLineDash([2, 7]);
      ctx.strokeStyle = "rgba(10,10,12,0.55)";
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.setLineDash([]);

      // ── card follows last point ────────────────
      const end = pts[SEGMENTS];
      const prev = pts[SEGMENTS - 2];
      const target = (Math.atan2(end.y - prev.y, end.x - prev.x) * 180) / Math.PI - 90;
      angVel += (target - angle) * 0.18;
      angVel *= 0.72;
      angle += angVel;
      const vx = end.x - end.px;
      const vy = end.y - end.py;
      const speed = Math.hypot(vx, vy);
      if (speed > 14 && drag.lastSpeed <= 14 && performance.now() - lastClink > 180) {
        lastClink = performance.now();
        sfx.clink(speed / 8);
      }
      drag.lastSpeed = speed;
      const tiltY = Math.max(-35, Math.min(35, vx * 2.2)) + flipRef.current;
      const tiltX = Math.max(-25, Math.min(25, -vy * 1.6));
      cd.style.transformOrigin = "50% 14px";
      cd.style.transform = `translate3d(${end.x}px, ${end.y}px, 0) translate(-50%, -14px) scale(${scale}) rotate(${angle}deg) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`;
      cd.style.setProperty("--shine", `${50 + angle * 3 + vx * 4}%`);
      cd.style.setProperty("--hue", `${(angle * 4 + vx * 3 + 360) % 360}deg`);
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      vis.disconnect();
      ro.disconnect();
      cd.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [start]);

  return (
    <div className="lanyard" ref={wrap}>
      <canvas ref={canvas} />
      <div
        className="idcard"
        ref={card}
        data-cursor="drag · 2×click"
        onDoubleClick={() => {
          setFlipped((f) => !f);
          sfx.glitch();
        }}
      >
        <div className="idcard__face idcard__front">
          <div className="idcard__clip" />
          <div className="idcard__holo" />
          <div className="idcard__top mono">
            <span>ACCESS PASS</span>
            <span className="accent">● LIVE</span>
          </div>
          <div className="idcard__photo">
            <div className="idcard__initials display">
              {profile.firstName[0]}
              {profile.lastName[0]}
            </div>
            <div className="idcard__scan" />
          </div>
          <div className="idcard__name display">
            {profile.firstName}
            <br />
            {profile.lastName}
          </div>
          <div className="idcard__role mono">{profile.role}</div>
          <div className="idcard__row mono">
            <div>
              <small>ID</small>
              {profile.idNumber}
            </div>
            <div>
              <small>CLEARANCE</small>
              {profile.clearance}
            </div>
          </div>
          <div className="idcard__barcode">
            {barcode.map((b, i) => (
              <i key={i} style={{ width: b }} />
            ))}
          </div>
        </div>
        <div className="idcard__face idcard__back">
          <div className="idcard__clip" />
          <div className="idcard__holo" />
          <div className="idcard__backgrid">
            {Array.from({ length: 121 }).map((_, i) => (
              <i key={i} className={(i * 7919) % 3 === 0 || (i * 31) % 5 === 0 ? "on" : ""} />
            ))}
          </div>
          <p className="mono small">
            IF FOUND, PLEASE RETURN TO
            <br />
            <span className="accent">{profile.handle}</span>
          </p>
          <p className="mono small dim">
            This card grants access to good code, clean commits and very smooth animations.
          </p>
          <div className="idcard__sig display">{profile.firstName.toLowerCase()}.</div>
        </div>
      </div>
    </div>
  );
}
