"use client";

import { idle } from "@/lib/idle";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, stack } from "@/data/profile";
import { tech } from "@/data/tech";
import { sfx } from "@/lib/sfx";
import { lite } from "@/lib/theme";
import SectionHead, { Line } from "./SectionHead";

const PADS = stack.flatMap((g) => g.items.map((name) => ({ name, group: g.group, ...tech[name] })));
const COLS = 6;
const PHONE = "(max-width: 600px)";

// isomorphic layout: one step per column, two per row, so any neighbours sound good together
const noteOf = (i: number) => (i % COLS) + (Math.ceil(PADS.length / COLS) - 1 - Math.floor(i / COLS)) * 2;
const panOf = (i: number) => ((i % COLS) / (COLS - 1) - 0.5) * 1.1;

const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const usedOn = (name: string) => projects.filter((p) => p.stack.some((s) => key(s) === key(name))).map((p) => p.title);

const Logo = ({ icon }: { icon: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <use href={`/stack.svg?v=${process.env.LOGOS}#${icon}`} />
  </svg>
);

/** The tech stack as a pad machine: hover or tap a tool to play it, pick a group to strum it. */
export default function Stack() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const scope = useRef<HTMLCanvasElement>(null);
  const energy = useRef(0);
  const tint = useRef("#9d8cff");
  const timers = useRef<number[]>([]);
  const [now, setNow] = useState<number | null>(null);
  const [group, setGroup] = useState<string | null>(null);

  const cells = () => Array.from(grid.current!.children) as HTMLElement[];

  /** light a pad up; it glows in the tool's own colour and fades */
  const light = (el: Element) => {
    el.classList.remove("is-hit");
    void (el as HTMLElement).offsetWidth;
    el.classList.add("is-hit");
  };

  const play = (i: number, vel = 0.6) => {
    sfx.pad(noteOf(i), vel, panOf(i));
    energy.current = Math.min(1, energy.current + vel);
    tint.current = PADS[i].color;
    light(cells()[i]);
    setNow(i);
  };

  /** a press sends a ring through the pads around it */
  const press = (i: number) => {
    play(i, 1);
    sfx.thump();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const all = cells();
    const o = all[i];
    const cx = o.offsetLeft;
    const cy = o.offsetTop;
    all.forEach((el, k) => {
      const d = Math.hypot(el.offsetLeft - cx, el.offsetTop - cy) / o.offsetWidth;
      if (d > 3.2) return;
      gsap.fromTo(
        el.firstElementChild,
        { scale: k === i ? 0.82 : 1 - 0.09 / d, y: k === i ? 4 : 0 },
        { scale: 1, y: 0, duration: 0.7, delay: d * 0.055, ease: "elastic.out(1, 0.45)", overwrite: true, immediateRender: k === i, clearProps: "transform" }
      );
    });
  };

  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const strum = (name: string | null) => {
    stop();
    setGroup(name);
    if (!name) return;
    PADS.map((p, i) => (p.group === name ? i : -1))
      .filter((i) => i >= 0)
      .forEach((i, k) => timers.current.push(window.setTimeout(() => play(i, 0.7), k * 85)));
  };
  useEffect(() => stop, []);

  // phones show one group at a time: every tool at once is several screens tall
  useEffect(() => {
    if (window.matchMedia(PHONE).matches) setGroup(stack[0].group);
  }, []);
  useEffect(() => {
    if (window.matchMedia(PHONE).matches) ScrollTrigger.refresh();
  }, [group]);

  useEffect(() => {
    let ctx: gsap.Context | null = null;
    // queued: runs as its own small task after the page starts
    const cancel = idle(() => {
      ctx = gsap.context(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const flat = lite();
        const pads = cells();
        const cols = getComputedStyle(grid.current!).gridTemplateColumns.split(" ").length;
        const spread = { grid: [Math.ceil(pads.length / cols), cols] as [number, number], from: "center" as const, amount: 0.7 };
        // pads drop into their slots from the centre out, then one wave of light runs across
        gsap
          .timeline({ scrollTrigger: { trigger: grid.current, start: "top 78%", once: true } })
          .call(() => sfx.padsIn())
          .from(pads, {
            autoAlpha: 0,
            scale: flat ? 0.7 : 0.3,
            z: flat ? 0 : 420,
            rotateX: flat ? 0 : 50,
            duration: 0.9,
            ease: "expo.out",
            stagger: spread,
            clearProps: "transform,opacity,visibility",
          })
          .call(() => pads.forEach((p, i) => timers.current.push(window.setTimeout(() => light(p), ((i % cols) + Math.floor(i / cols)) * 45))), [], 0.95);
        gsap.from(".deck__screen", {
          autoAlpha: 0,
          x: flat ? 0 : -60,
          y: flat ? 30 : 0,
          duration: 1,
          ease: "expo.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: ".deck__side", start: "top 85%", once: true },
        });
      }, root);
    });
    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  // the screen's waveform: idles flat, swells with what you play, in the tool's colour
  useEffect(() => {
    const c = scope.current!;
    const g = c.getContext("2d")!;
    let raf = 0,
      w = 0,
      h = 0,
      onScreen = false;
    // resizing a canvas reallocates it: only do it when the size actually changes
    const size = () => {
      w = c.width = c.clientWidth * 2;
      h = c.height = c.clientHeight * 2;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(c);
    const draw = (t: number) => {
      if (!onScreen) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(draw);
      energy.current *= 0.965;
      const e = energy.current;
      g.clearRect(0, 0, w, h);
      g.lineWidth = 3;
      for (const [amp, speed, alpha] of [
        [1, 90, 1],
        [0.6, -140, 0.35],
      ]) {
        g.globalAlpha = alpha;
        g.strokeStyle = e > 0.04 ? tint.current : "rgba(236,232,225,0.35)";
        g.beginPath();
        for (let x = 0; x <= w; x += 5) {
          const k = x / w;
          const y = h / 2 + (Math.sin(k * 26 + t / speed) * h * 0.42 * e * amp + Math.sin(k * 6 + t / 700) * 3) * Math.sin(k * Math.PI);
          if (x === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        }
        g.stroke();
      }
      g.globalAlpha = 1;
    };
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const cur = now === null ? null : PADS[now];
  const uses = cur ? usedOn(cur.name) : [];

  return (
    <section className="section stack" id="stack" ref={root}>
      <SectionHead
        index="03"
        label="Stack"
        title={
          <>
            <Line>Play my</Line>
            <Line>
              <em>stack.</em>
            </Line>
          </>
        }
      />
      <div className="deck">
        <div className="deck__side">
          <div className="deck__screen" style={{ "--c": cur?.color ?? "#9d8cff" } as React.CSSProperties}>
            <div className="deck__now" key={cur?.name ?? "idle"}>
              {cur ? (
                <>
                  <div className="deck__name">
                    <Logo icon={cur.icon} />
                    <strong className="display">{cur.name}</strong>
                  </div>
                  <span className="mono">
                    {cur.group}
                    {uses.length > 0 && ` · used on ${uses.join(", ")}`}
                  </span>
                </>
              ) : (
                <>
                  <div className="deck__name">
                    <b className="deck__count display">{PADS.length}</b>
                    <strong className="display">tools I use</strong>
                  </div>
                  <span className="mono">Tap or hover to play</span>
                </>
              )}
            </div>
            <canvas className="deck__scope" ref={scope} aria-hidden />
          </div>
          <div className="deck__groups mono" role="group" aria-label="Play a group">
            <button data-silent aria-pressed={group === null} onClick={() => strum(null)}>
              All
            </button>
            {stack.map((g) => (
              <button key={g.group} data-silent aria-pressed={group === g.group} onClick={() => strum(g.group)}>
                {g.group}
              </button>
            ))}
          </div>
        </div>
        <div className={`pads ${group ? "has-group" : ""}`} ref={grid}>
          {PADS.map((p, i) => (
            <button
              key={p.name}
              data-silent
              className={`pad ${group === p.group ? "is-in" : ""}`}
              style={{ "--c": p.color } as React.CSSProperties}
              onPointerEnter={(e) => e.pointerType === "mouse" && play(i, 0.45)}
              onClick={() => press(i)}
            >
              <span className="pad__face">
                <Logo icon={p.icon} />
                <span className="pad__name">{p.name}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
