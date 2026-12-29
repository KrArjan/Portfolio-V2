"use client";

import photo from "@/assets/card.webp";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { sfx } from "@/lib/sfx";
import { profile, seo } from "@/data/profile";
import { lite, accentRGB, rgba } from "@/lib/theme";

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
    const phone = lite();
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
      floor = 0,
      raf = 0;

    const pts: P[] = [];
    const anchor = { x: 0, y: -20 };

    const layout = () => {
      dpr = lite() ? 1 : Math.min(devicePixelRatio, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      anchor.x = w * 0.5;
      scale = w < 600 ? 0.74 : 1;
      floor = h - 412 * scale - 10;
      // never longer than the space available, or the card would rest on the floor and tremble
      const len = Math.min(h * (w < 600 ? 0.3 : 0.42), floor - anchor.y - 10);
      seg = Math.max(10, len / SEGMENTS);
    };
    layout();
    const fade = ctx.createLinearGradient(0, 0, 0, 90);
    fade.addColorStop(0, "#000");
    fade.addColorStop(1, "transparent");

    // drop the card in from above, with a sideways swing
    for (let i = 0; i <= SEGMENTS; i++) {
      // phones: the card sits under the text, so it starts already hanging and just sways into place
      const x = anchor.x + i * (phone ? seg * 0.2 : 9);
      const y = phone ? anchor.y + i * seg * 0.98 : anchor.y - (SEGMENTS - i) * 4 - 260;
      pts.push({ x, y, px: phone ? x : x - 6, py: y });
    }

    const ro = new ResizeObserver(layout);
    ro.observe(el);
    const prevX = new Float32Array(pts.length);
    const prevY = new Float32Array(pts.length);
    pts.forEach((p, i) => {
      prevX[i] = p.x;
      prevY[i] = p.y;
    });
    const rp = pts.map((p) => ({ x: p.x, y: p.y }));

    // ── dragging ───────────────────────────────────
    const drag = { on: false, x: 0, y: 0, ox: 0, oy: 0 };
    // box position is read once per grab (and on scroll), never inside pointermove:
    // reading layout right after the frame loop writes the card transform forces a reflow every move
    let box = { left: 0, top: 0 };
    const measureBox = () => {
      const r = el.getBoundingClientRect();
      box = { left: r.left, top: r.top };
    };
    const onScroll = () => {
      if (drag.on) measureBox();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const local = (e: PointerEvent) => ({ x: e.clientX - box.left, y: e.clientY - box.top });
    // touch: swiping up or down over the card scrolls the page; only a sideways pull grabs it
    let touchAt: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        touchAt = { x: e.clientX, y: e.clientY };
        return;
      }
      e.preventDefault();
      grab(e);
    };
    const grab = (e: PointerEvent) => {
      measureBox();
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
      if (touchAt && Math.abs(e.clientX - touchAt.x) > 6 && Math.abs(e.clientX - touchAt.x) > Math.abs(e.clientY - touchAt.y)) {
        touchAt = null;
        grab(e);
      }
      if (!drag.on) return;
      const p = local(e);
      drag.x = p.x;
      drag.y = p.y;
    };
    const up = () => {
      touchAt = null;
      if (!drag.on) return;
      drag.on = false;
      // throw with the smoothed speed: the last single step can read 0 or double
      const end = pts[SEGMENTS];
      const k = Math.min(1, 34 / (Math.hypot(vel.x, vel.y) || 1)) / PER_60;
      end.px = end.x - vel.x * k;
      end.py = end.y - vel.y * k;
      cd.classList.remove("is-grabbed");
      sfx.release();
    };
    cd.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);

    // physics runs at a fixed 120Hz whatever the screen does; rendering interpolates between steps
    const PER_60 = 2; // physics steps per 1/60 s
    const DT = 1 / (60 * PER_60);
    const GRAVITY = 0.55 / (PER_60 * PER_60);
    const DAMP = Math.pow(0.985, 1 / PER_60);

    let angle = 0;
    let prevAngle = 0;
    let angVel = 0; // deg/s
    let link = seg; // current link length: stretches while over-pulled, eases back after
    const vel = { x: 0, y: 0 }; // smoothed card speed, px per 1/60 s
    const holos = Array.from(cd.querySelectorAll<HTMLElement>(".idcard__holo"));
    let lastClink = 0;
    let wasFast = false;

    // where the held clip goes: exactly under the pointer within the strap's reach,
    // then increasingly elastic instead of fighting the physics
    const hold = { x: 0, y: 0 };
    const STRETCH = 150;
    const aim = () => {
      const x = Math.max(30, Math.min(w - 30, drag.x + drag.ox));
      const y = Math.max(4, Math.min(floor, drag.y + drag.oy));
      const dx = x - anchor.x;
      const dy = y - anchor.y;
      const d = Math.hypot(dx, dy) || 1;
      const reach = seg * SEGMENTS;
      const k = d > reach ? (reach + STRETCH * (1 - Math.exp((reach - d) / STRETCH))) / d : 1;
      hold.x = anchor.x + dx * k;
      hold.y = anchor.y + dy * k;
    };
    const pin = () => {
      if (!drag.on) return;
      pts[SEGMENTS].x = hold.x;
      pts[SEGMENTS].y = hold.y;
    };

    const simulate = () => {
      // integrate
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i];
        const vx = (p.x - p.px) * DAMP;
        const vy = (p.y - p.py) * DAMP;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + GRAVITY;
      }
      pts[0].x = anchor.x;
      pts[0].y = anchor.y;
      if (drag.on) aim();
      pin();
      // the strap gives just enough to reach the hand, then relaxes smoothly once let go
      link += (seg - link) * (1 - Math.exp(-DT / 0.09));
      if (drag.on) link = Math.max(link, Math.hypot(hold.x - anchor.x, hold.y - anchor.y) / SEGMENTS);
      // constraints
      for (let k = 0; k < 20; k++) {
        for (let i = 0; i < SEGMENTS; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.0001;
          const diff = (d - link) / d;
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
        pin();
      }
      // keep inside the box; touching an edge kills the speed into it
      for (const p of pts) {
        if (p.x < 30) p.x = p.px = 30;
        else if (p.x > w - 30) p.x = p.px = w - 30;
      }
      const end = pts[SEGMENTS];
      if (end.y > floor) end.y = end.py = floor;

      // smoothed speed of the clip
      const s = 1 - Math.exp(-DT / 0.06);
      vel.x += ((end.x - end.px) * PER_60 - vel.x) * s;
      vel.y += ((end.y - end.py) * PER_60 - vel.y) * s;

      // hang angle: follow the strap when it is taut, hang straight down when it is slack
      const from = pts[SEGMENTS - 3];
      const taut = Math.hypot(end.x - anchor.x, end.y - anchor.y) / (link * SEGMENTS);
      const t = Math.max(0, Math.min(1, (taut - 0.7) / 0.25));
      const strap = (Math.atan2(from.x - end.x, Math.max(1, end.y - from.y)) * 180) / Math.PI;
      const swing = Math.max(-24, Math.min(24, vel.x * 1.1)) * (1 - t);
      const target = Math.max(-75, Math.min(75, strap)) * t * t * (3 - 2 * t) + swing;
      prevAngle = angle;
      angVel += ((target - angle) * 190 - angVel * 15) * DT;
      angle += angVel * DT;
    };

    const STEP = 1000 * DT;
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
      // after a stall just carry on from here rather than fast-forwarding (that looked like a jump)
      accum += Math.min(now - last, 100);
      last = now;
      while (accum >= STEP) {
        for (let i = 0; i < pts.length; i++) {
          prevX[i] = pts[i].x;
          prevY[i] = pts[i].y;
        }
        simulate();
        accum -= STEP;
      }
      // render between the last two physics states (smooth on 120/144Hz screens);
      // a grabbed card is drawn exactly at the pointer
      const alpha = accum / STEP;
      for (let i = 0; i < pts.length; i++) {
        rp[i].x = prevX[i] + (pts[i].x - prevX[i]) * alpha;
        rp[i].y = prevY[i] + (pts[i].y - prevY[i]) * alpha;
      }
      if (drag.on) {
        aim();
        rp[SEGMENTS].x = hold.x;
        rp[SEGMENTS].y = hold.y;
      }

      // ── draw strap ─────────────────────────────
      ctx.clearRect(0, 0, w, h);
      const path = () => {
        ctx.beginPath();
        ctx.moveTo(rp[0].x, rp[0].y);
        for (let i = 1; i < rp.length - 1; i++) {
          const mx = (rp[i].x + rp[i + 1].x) / 2;
          const my = (rp[i].y + rp[i + 1].y) / 2;
          ctx.quadraticCurveTo(rp[i].x, rp[i].y, mx, my);
        }
        const last = rp[rp.length - 1];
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
      if (phone) {
        // the strap fades in from nothing instead of starting at a hard edge
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = fade;
        ctx.fillRect(0, 0, w, 90);
        ctx.globalCompositeOperation = "source-over";
      }

      // ── card follows last point ────────────────
      const rend = rp[SEGMENTS];
      const rot = prevAngle + (angle - prevAngle) * alpha;
      const speed = Math.hypot(vel.x, vel.y);
      if (speed > 14 && !wasFast && now - lastClink > 180) {
        lastClink = now;
        sfx.clink(speed / 8);
      }
      wasFast = speed > (wasFast ? 9 : 14);
      const tiltY = Math.max(-32, Math.min(32, vel.x * 1.7)) + flipRef.current;
      const tiltX = Math.max(-22, Math.min(22, -vel.y * 1.3));
      cd.style.transformOrigin = "50% 14px";
      cd.style.transform = `translate3d(${rend.x}px, ${rend.y}px, 0) translate(-50%, -14px) scale(${scale}) rotate(${rot}deg) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`;
      // holo sheen slides via a GPU transform (no repaint)
      const sh = Math.max(0, Math.min(1, (50 + rot * 3 + vel.x * 4) / 100));
      const tx = (-(1.6 * sh) / 2.6) * 100;
      for (const h of holos) h.style.transform = `translate3d(${tx.toFixed(2)}%,0,0)`;
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      vis.disconnect();
      ro.disconnect();
      cd.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("scroll", onScroll);
    };
  }, [start]);

  return (
    <div className={`lanyard ${start ? "is-on" : ""}`} ref={wrap}>
      <canvas ref={canvas} />
      <div
        className="idcard"
        ref={card}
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
            <img src={photo.src} alt={`${seo.fullName}, ${profile.role}`} width={photo.width} height={photo.height} draggable={false} />
            <div className="idcard__scan" />
          </div>
          <div className="idcard__name display">
            {profile.firstName}
            <br />
            {profile.lastName}
          </div>
          <div className="idcard__handle mono">
            <span>{profile.handle}</span>
            {profile.say && <span>say “{profile.say}”</span>}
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
