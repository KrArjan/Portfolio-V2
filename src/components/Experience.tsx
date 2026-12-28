"use client";

import { idle } from "@/lib/idle";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sfx } from "@/lib/sfx";
import { scrambleTo } from "@/lib/scramble";

gsap.registerPlugin(ScrollTrigger);
if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse), (max-width: 899px)").matches) {
  gsap.config({ force3D: false });
}

type Ctx = {
  booted: boolean;
  setBooted: (b: boolean) => void;
  go: (target: string, label?: string) => void;
  lenis: React.RefObject<Lenis | null>;
};

const ExperienceCtx = createContext<Ctx | null>(null);
export const useExperience = () => {
  const c = useContext(ExperienceCtx);
  if (!c) throw new Error("useExperience outside provider");
  return c;
};

const BARS = 9;

export default function Experience({ children }: { children: React.ReactNode }) {
  const [booted, setBooted] = useState(false);
  const lenis = useRef<Lenis | null>(null);
  const shutter = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const code = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  // smooth scroll, wired into GSAP's ticker
  useEffect(() => {
    // never resume mid-page: pinned sections + the loader break if the browser restores scroll
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    ScrollTrigger.clearScrollMemory("manual");
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo(0, 0);
    // (nothing on unload: moving the old page as it closes shows up as a jump on reload)

    const l = new Lenis({ duration: 1.25, smoothWheel: true, wheelMultiplier: 0.9 });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    // scroll "air": wind that swells with scroll speed, silent when still
    l.on("scroll", (e: Lenis) => sfx.air(Math.abs(e.velocity)));
    const raf = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    l.scrollTo(0, { immediate: true, force: true });
    l.stop();
    return () => {
      gsap.ticker.remove(raf);
      l.destroy();
    };
  }, []);

  useEffect(() => {
    if (booted) {
      window.scrollTo(0, 0);
      lenis.current?.scrollTo(0, { immediate: true, force: true });
      lenis.current?.start();
      document.documentElement.classList.add("is-booted");
      // (Reveals measures the page once, after it has set itself up)
      // building the audio graph is real work, so it waits until the loader is out of the way
      const t = setTimeout(() => idle(() => sfx.unlock()), 900);
      return () => clearTimeout(t);
    }
  }, [booted]);

  // global UI sounds: hover + click on anything interactive
  useEffect(() => {
    const sel = "a, button:not([data-silent]), [data-sfx]";
    let last: Element | null = null;
    const over = (e: PointerEvent) => {
      const el = (e.target as Element).closest(sel);
      if (el && el !== last) sfx.hover();
      last = el;
    };
    // sound is on by default (unless the visitor turned it off before).
    // Browsers may block audio until a click / tap / key press: we try after the loader, then on every gesture.
    sfx.loadPref();
    const unlock = () => sfx.unlock();
    const wake = () => document.visibilityState === "visible" && unlock();
    // typing sounds for every text field on the site (contact form, terminal, …)
    const keys = (e: KeyboardEvent) => {
      unlock();
      const t = e.target as HTMLElement;
      const typing = t.matches?.("input, textarea, [contenteditable='true']");
      if (!typing || e.repeat && e.key !== "Backspace") return;
      if (e.key === "Enter") sfx.type("enter");
      else if (e.key === "Backspace" || e.key === "Delete") sfx.type("back");
      else if (e.key === " ") sfx.type("space");
      else if (e.key.length === 1) sfx.type("key");
    };
    const down = (e: PointerEvent) => {
      unlock();
      if ((e.target as Element).closest(sel)) sfx.click();
    };
    window.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    window.addEventListener("keydown", keys);
    window.addEventListener("touchend", unlock);
    window.addEventListener("click", unlock, true);
    document.addEventListener("visibilitychange", wake);
    return () => {
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("keydown", keys);
      window.removeEventListener("touchend", unlock);
      window.removeEventListener("click", unlock, true);
      document.removeEventListener("visibilitychange", wake);
    };
  }, []);

  // the "frequency shutter" section transition
  const go = useCallback((target: string, text?: string) => {
    if (busy.current || !shutter.current) return;
    busy.current = true;
    const bars = shutter.current.querySelectorAll<HTMLElement>(".shutter__bar");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      lenis.current?.scrollTo(target, { immediate: true });
      busy.current = false;
      return;
    }
    const tl = gsap.timeline({
      onComplete: () => {
        busy.current = false;
        // fully hidden while idle: no composited full-screen layers between transitions
        gsap.set(shutter.current, { pointerEvents: "none", visibility: "hidden" });
      },
    });
    gsap.set(shutter.current, { pointerEvents: "auto", autoAlpha: 1, visibility: "visible" });
    sfx.whooshIn();
    tl.fromTo(
      bars,
      { scaleY: 0, transformOrigin: "50% 100%" },
      {
        scaleY: 1,
        duration: 0.55,
        ease: "expo.inOut",
        stagger: { each: 0.035, from: "center" },
      }
    )
      .add(() => {
        if (label.current) {
          gsap.set(label.current, { autoAlpha: 1 });
          scrambleTo(label.current, (text || target.replace("#", "")).toUpperCase(), {
            duration: 0.5,
            onTick: () => sfx.type(),
          });
        }
        if (code.current) code.current.textContent = `TUNING → ${target.toUpperCase()}  ·  ${(88 + Math.random() * 20).toFixed(1)} MHz`;
        gsap.set(code.current, { autoAlpha: 1 });
        lenis.current?.scrollTo(target, { immediate: true, force: true });
        ScrollTrigger.update();
      }, "-=0.05")
      .to({}, { duration: 0.45 })
      .add(() => {
        sfx.whooshOut();
        gsap.to([label.current, code.current], { autoAlpha: 0, duration: 0.2 });
      })
      .to(bars, {
        scaleY: 0,
        transformOrigin: "50% 0%",
        duration: 0.6,
        ease: "expo.inOut",
        stagger: { each: 0.035, from: "edges" },
      });
  }, []);

  return (
    <ExperienceCtx.Provider value={{ booted, setBooted, go, lenis }}>
      {children}
      <div className="shutter" ref={shutter} aria-hidden>
        {Array.from({ length: BARS }).map((_, i) => (
          <div className="shutter__bar" key={i}>
            <span />
          </div>
        ))}
        <div className="shutter__label" ref={label} />
        <div className="shutter__code mono" ref={code} />
      </div>
    </ExperienceCtx.Provider>
  );
}
