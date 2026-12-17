"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { profile, projects, stack } from "@/data/profile";
import { sfx } from "@/lib/sfx";
import { useExperience } from "./Experience";

type Line = { k: "in" | "out" | "err"; t: string };

const SECTIONS = ["top", "about", "work", "stack", "log", "contact"];

/** Hidden command line — press "/" anywhere (or tap the chip). */
export default function Terminal() {
  const { go, booted } = useExperience();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([
    { k: "out", t: `signal-sh 2.27 — type "help" to list commands.` },
  ]);
  const [val, setVal] = useState("");
  const hist = useRef<string[]>([]);
  const hi = useRef(-1);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") {
        if (e.key === "Escape") setOpen(false);
        return;
      }
      if (e.key === "/" || e.key === "`") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  useEffect(() => {
    if (!panel.current) return;
    sfx.menu(open);
    if (open) {
      sfx.glitch();
      gsap.set(panel.current, { display: "flex" });
      gsap.fromTo(
        panel.current,
        { clipPath: "inset(50% 0 50% 0)", autoAlpha: 0 },
        { clipPath: "inset(0% 0 0% 0)", autoAlpha: 1, duration: 0.45, ease: "expo.out" }
      );
      setTimeout(() => input.current?.focus(), 50);
    } else {
      gsap.to(panel.current, {
        clipPath: "inset(50% 0 50% 0)",
        autoAlpha: 0,
        duration: 0.3,
        ease: "expo.in",
        onComplete: () => {
          if (panel.current) gsap.set(panel.current, { display: "none" });
        },
      });
    }
  }, [open]);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    const [c, ...args] = cmd.split(/\s+/);
    const out: Line[] = [{ k: "in", t: cmd }];
    const say = (t: string, k: Line["k"] = "out") => out.push({ k, t });
    switch (c?.toLowerCase()) {
      case "":
        break;
      case "help":
        say("whoami      — who is this");
        say("projects    — list transmissions");
        say("stack       — list tools");
        say("goto <x>    — jump to " + SECTIONS.join(" | "));
        say("sound on|off");
        say("socials     — where to find me");
        say("hire        — you know you want to");
        say("clear, exit");
        break;
      case "whoami":
        say(`${profile.firstName} ${profile.lastName} — ${profile.role}, ${profile.location}`);
        say(profile.tagline);
        break;
      case "projects":
        projects.forEach((p, i) => say(`CH-${String(i + 1).padStart(2, "0")}  ${p.title.padEnd(12)} ${p.kind}`));
        break;
      case "stack":
        stack.forEach((s) => say(`${s.group.padEnd(10)} ${s.items.join(", ")}`));
        break;
      case "socials":
        profile.socials.forEach((s) => say(`${s.label.padEnd(12)} ${s.href}`));
        break;
      case "goto": {
        const s = (args[0] || "").toLowerCase().replace("home", "top").replace("experience", "log");
        if (!SECTIONS.includes(s)) say(`goto: unknown section "${args[0] ?? ""}"`, "err");
        else {
          say(`tuning to #${s}…`);
          setTimeout(() => {
            setOpen(false);
            go(`#${s}`, s === "top" ? "Home" : s);
          }, 250);
        }
        break;
      }
      case "sound":
        if (args[0] === "off") sfx.setEnabled(false);
        else sfx.setEnabled(true);
        say(`sound ${sfx.enabled ? "on" : "off"}`);
        break;
      case "hire":
      case "sudo":
        say("permission granted. opening a channel…");
        sfx.success();
        setTimeout(() => {
          setOpen(false);
          go("#contact", "Contact");
        }, 600);
        break;
      case "clear":
        setLines([]);
        return;
      case "exit":
        setOpen(false);
        break;
      case "rm":
        say("nice try.", "err");
        break;
      default:
        say(`command not found: ${c}`, "err");
        sfx.glitch();
    }
    setLines((l) => [...l, ...out]);
  };

  return (
    <>
      <button className={`term-chip mono small ${booted ? "is-in" : ""}`} onClick={() => setOpen(true)} data-cursor="terminal">
        <kbd>/</kbd> terminal
      </button>
      <div className="term" ref={panel} role="dialog" aria-label="Terminal" style={{ display: "none" }}>
        <div className="term__bar mono small">
          <span>
            <i /> <i /> <i />
          </span>
          <span className="dim">signal-sh — {profile.handle}</span>
          <button onClick={() => setOpen(false)} aria-label="Close terminal">
            esc ✕
          </button>
        </div>
        <div className="term__body mono" data-lenis-prevent ref={body} onClick={() => input.current?.focus()}>
          {lines.map((l, i) => (
            <div key={i} className={`term__line term__line--${l.k}`}>
              {l.k === "in" && <span className="accent">❯ </span>}
              {l.t}
            </div>
          ))}
          <form
            className="term__prompt"
            onSubmit={(e) => {
              e.preventDefault();
              if (val.trim()) hist.current.unshift(val);
              hi.current = -1;
              run(val);
              setVal("");
            }}
          >
            <span className="accent">❯</span>
            <input
              ref={input}
              value={val}
              onChange={(e) => {
                setVal(e.target.value);
                sfx.type();
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp") {
                  hi.current = Math.min(hist.current.length - 1, hi.current + 1);
                  setVal(hist.current[hi.current] ?? "");
                } else if (e.key === "ArrowDown") {
                  hi.current = Math.max(-1, hi.current - 1);
                  setVal(hi.current < 0 ? "" : hist.current[hi.current]);
                }
              }}
              spellCheck={false}
              autoComplete="off"
              aria-label="Command"
            />
          </form>
        </div>
      </div>
    </>
  );
}
