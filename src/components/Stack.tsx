"use client";

import { idle } from "@/lib/idle";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { stack } from "@/data/profile";
import { sfx } from "@/lib/sfx";
import { lite, accentRGB, rgba } from "@/lib/theme";
import SectionHead, { Line } from "./SectionHead";

/** The tech stack as a playable instrument: each key is a note. */
export default function Stack() {
  const root = useRef<HTMLElement>(null);
  const scope = useRef<HTMLCanvasElement>(null);
  const energy = useRef(0);

  useEffect(() => {
    // queued: runs as its own small task after the page starts
    let ctx: gsap.Context | null = null;
    const cancel = idle(() => {
      ctx = gsap.context(() => {
        gsap.from(".key", {
          y: 40,
          autoAlpha: 0,
          rotateX: lite() ? 0 : -60,
          clearProps: "transform,opacity,visibility",
          duration: 1,
          ease: "expo.out",
          stagger: { each: 0.025, from: "random" },
          scrollTrigger: { trigger: ".keys", start: "top 85%" },
        });
      }, root);
    });
    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  // little oscilloscope that reacts to what you play
  useEffect(() => {
    const c = scope.current!;
    const g = c.getContext("2d")!;
    const acc = rgba(accentRGB(), 1);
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
      energy.current *= 0.96;
      const e = energy.current;
      g.clearRect(0, 0, w, h);
      g.lineWidth = 3;
      g.strokeStyle = e > 0.05 ? acc : "rgba(236,232,225,0.35)";
      g.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const k = x / w;
        const y =
          h / 2 +
          Math.sin(k * 40 + t / 90) * h * 0.32 * e * Math.sin(k * Math.PI) +
          Math.sin(k * 7 + t / 600) * 3;
        if (x === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.stroke();
    };
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const play = (el: HTMLElement, n: number) => {
    sfx.note(n);
    energy.current = Math.min(1, energy.current + 0.6);
    gsap.fromTo(el, { y: 6 }, { y: 0, duration: 0.6, ease: "elastic.out(1, 0.35)" });
    el.classList.remove("is-hit");
    void el.offsetWidth;
    el.classList.add("is-hit");
  };

  let n = 0;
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
      <p className="stack__hint mono small dim" data-reveal="fade">
        ♪ every tool is a key — hover or tap to play
      </p>
      <canvas className="stack__scope" ref={scope} aria-hidden data-reveal="clip" />
      <div className="keys">
        {stack.map((grp) => (
          <div className="keys__row" key={grp.group} data-reveal="card">
            <div className="keys__group mono small dim">{grp.group}</div>
            <div className="keys__list">
              {grp.items.map((it) => {
                const note = n++;
                return (
                  <button
                    key={it}
                    className="key"
                    onPointerEnter={(e) => e.pointerType === "mouse" && play(e.currentTarget, note)}
                    onClick={(e) => play(e.currentTarget, note)}
                  >
                    <span className="key__note mono">{["C", "D♯", "F", "G", "A♯"][note % 5]}</span>
                    <span className="key__label">{it}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
