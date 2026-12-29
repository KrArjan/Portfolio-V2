"use client";

import { idle } from "@/lib/idle";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile, projects } from "@/data/profile";
import { sfx } from "@/lib/sfx";
import SectionHead, { Line } from "./SectionHead";
import ProjectArt from "./ProjectArt";

gsap.registerPlugin(ScrollTrigger);

const GITHUB = profile.socials.find((x) => x.icon === "github")?.href ?? "https://github.com";

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const reel = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // queued (one task each, in page order so pins still measure correctly)
    let mm: gsap.MatchMedia | null = null;
    const cancel = idle(() => {
      const m = gsap.matchMedia();
      mm = m;
      m.add("(min-width: 900px)", () => {
        const tr = track.current!;
        const dist = () => tr.scrollWidth - window.innerWidth + 80;
        // the reel is held in place by CSS (position: sticky); this makes room for the sideways scroll
        const room = () => {
          reel.current!.style.height = `calc(100vh + ${dist()}px)`;
        };
        room();
        ScrollTrigger.addEventListener("refreshInit", room);
        let lastIdx = -1;
        let lastSkew = 0;
        const tween = gsap.to(tr, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: reel.current,
            start: "top top",
            end: () => `+=${dist()}`,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (st) => {
              const idx = Math.min(projects.length - 1, Math.floor(st.progress * projects.length));
              if (idx !== lastIdx) {
                lastIdx = idx;
                if (counter.current) counter.current.textContent = String(idx + 1).padStart(2, "0");
                if (st.isActive) sfx.tick();
              }
              // only touch the CSS var when it really changes (each write restyles the whole reel)
              const sk = Math.round(gsap.utils.clamp(-6, 6, st.getVelocity() / -400) * 4) / 4;
              if (sk !== lastSkew) {
                lastSkew = sk;
                tr.style.setProperty("--skew", `${sk}deg`);
              }
            },
          },
        });
        // each card scales in as it enters the viewport horizontally
        gsap.utils.toArray<HTMLElement>(".pcard").forEach((card) => {
          gsap.fromTo(
            card.querySelector(".pcard__inner"),
            { rotateY: -25, scale: 0.86, autoAlpha: 0.3 },
            {
              rotateY: 0,
              scale: 1,
              autoAlpha: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: "left 100%",
                end: "left 45%",
                scrub: true,
              },
            }
          );
        });
        return () => {
          ScrollTrigger.removeEventListener("refreshInit", room);
          if (reel.current) reel.current.style.height = "";
        };
      });
      m.add("(max-width: 899px)", () => {
        gsap.utils.toArray<HTMLElement>(".pcard").forEach((card) => {
          gsap.from(card, {
            y: 80,
            opacity: 0, // not hidden: the links must stay reachable by keyboard
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 90%" },
          });
        });
      });
    });
    return () => {
      cancel();
      mm?.revert();
    };
  }, []);

  // 3D tilt on hover
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotateY: x * 10, rotateX: -y * 10, duration: 0.5, ease: "power3.out" });
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const untilt = (e: React.PointerEvent<HTMLElement>) =>
    gsap.to(e.currentTarget, { rotateY: 0, rotateX: 0, duration: 1, ease: "elastic.out(1,0.5)" });

  return (
    <section className="section work" id="work" ref={root}>
      <SectionHead
        index="02"
        label="Selected work"
        title={
          <>
            <Line>Things I&apos;ve</Line>
            <Line>
              <em>transmitted.</em>
            </Line>
          </>
        }
      />
      <div className="work__reel" ref={reel}>
      <div className="work__pin">
        <div className="work__hud mono small">
          <span>
            CH <span className="accent" ref={counter}>01</span> / {String(projects.length).padStart(2, "0")}
          </span>
          <span className="dim">
            <span className="work__hint">scroll</span>
            <span className="work__hint work__hint--touch">swipe</span> to switch channel →
          </span>
        </div>
        <div
          className="work__track"
          ref={track}
          onScroll={(e) => {
            // phones: the row is swiped natively, so the counter follows it
            const el = e.currentTarget;
            const step = (el.firstElementChild as HTMLElement).offsetWidth + 14;
            const n = String(Math.min(projects.length, Math.round(el.scrollLeft / step) + 1)).padStart(2, "0");
            if (counter.current && counter.current.textContent !== n) {
              counter.current.textContent = n;
              sfx.tick();
            }
          }}
        >
          {projects.map((p, i) => (
            <article className="pcard" key={p.title}>
              <div className="pcard__inner" onPointerMove={tilt} onPointerLeave={untilt}>
                {p.href.startsWith("http") && (
                  <a href={p.href} target="_blank" rel="noreferrer" className="pcard__link" aria-label={`Open ${p.title}`} />
                )}
                <div className="pcard__art">
                  <ProjectArt hue={p.hue} seed={i + 1} />
                  <span className="pcard__ch mono small">CH-{String(i + 1).padStart(2, "0")}</span>
                  <span className="pcard__year mono small">{p.year}</span>
                </div>
                <div className="pcard__body">
                  <div className="pcard__kind mono small accent">{p.kind}</div>
                  <h3 className="pcard__title display" data-text={p.title}>
                    {p.title}
                  </h3>
                  <p className="pcard__blurb">{p.blurb}</p>
                  <div className="pcard__foot">
                    <ul className="chips">
                      {p.stack.map((s) => (
                        <li key={s} className="mono small">
                          {s}
                        </li>
                      ))}
                    </ul>
                    {p.repo && (
                      <a className="pcard__repo mono small" href={p.repo} target="_blank" rel="noreferrer">
                        source ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
          <article className="pcard pcard--end">
            <div className="pcard__inner pcard__inner--end">
              <a href={GITHUB} target="_blank" rel="noreferrer" className="pcard__link" aria-label="More projects on GitHub" />
              <p className="mono small dim">END OF BROADCAST</p>
              <p className="display pcard__more">More on GitHub →</p>
            </div>
          </article>
        </div>
      </div>
      </div>
    </section>
  );
}
