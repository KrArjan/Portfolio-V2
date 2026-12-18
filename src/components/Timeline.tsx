"use client";

import { idle } from "@/lib/idle";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "@/data/profile";
import { sfx } from "@/lib/sfx";
import SectionHead, { Line } from "./SectionHead";

export default function Timeline() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    // queued: runs as its own small task after the page starts
    let ctx: gsap.Context | null = null;
    const cancel = idle(() => {
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".tl__beam",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ".tl", start: "top 65%", end: "bottom 65%", scrub: true },
          }
        );
        gsap.utils.toArray<HTMLElement>(".tl__item").forEach((item) => {
          ScrollTrigger.create({
            trigger: item,
            start: "top 65%",
            onEnter: () => {
              item.classList.add("is-on");
              sfx.tick();
            },
            onLeaveBack: () => item.classList.remove("is-on"),
          });
          gsap.from(item.querySelectorAll(".tl__reveal"), {
            x: 60,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            stagger: 0.07,
            scrollTrigger: { trigger: item, start: "top 75%" },
          });
        });
      }, root);
    });
    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  return (
    <section className="section log" id="log" ref={root}>
      <SectionHead
        index="04"
        label="Transmission log"
        title={
          <>
            <Line>Where I&apos;ve</Line>
            <Line>
              <em>been.</em>
            </Line>
          </>
        }
      />
      <div className="tl">
        <div className="tl__rail">
          <div className="tl__beam" />
        </div>
        {timeline.map((t) => (
          <div className="tl__item" key={t.when + t.title} data-reveal="card">
            <span className="tl__node" />
            <div className="tl__when mono small tl__reveal">{t.when}</div>
            <div className="tl__body">
              <h3 className="tl__title display tl__reveal">{t.title}</h3>
              <div className="tl__org mono small accent tl__reveal">@ {t.org}</div>
              <p className="tl__text tl__reveal">{t.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
