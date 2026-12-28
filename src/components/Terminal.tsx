"use client";

import avatar from "@/assets/avatar.webp";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { profile, talk, timeline } from "@/data/profile";
import { ask, QUICK, type Reply, type View } from "@/lib/ask";
import { sfx } from "@/lib/sfx";
import { useExperience } from "./Experience";
import Icon from "./Icons";

type Entry = { id: number; q?: string; reply: Reply };

const HELLO: Entry = {
  id: 0,
  reply: { text: `Hey, I'm ${talk.name}. Ask me anything in your own words, or tap a question below.` },
};

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** "Ask me" terminal: type a normal question, get an answer with cards. Press "/" anywhere to open it. */
export default function Terminal() {
  const { go, booted } = useExperience();
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<Entry[]>([HELLO]);
  const [val, setVal] = useState("");
  const [quick, setQuick] = useState(true);
  const hist = useRef<string[]>([]);
  const hi = useRef(-1);
  const id = useRef(1);
  const panel = useRef<HTMLDivElement>(null);
  const chip = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      const t = e.target as HTMLElement;
      if (t.matches?.("input, textarea") || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "/" || e.key === "`") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  useEffect(() => {
    const p = panel.current!;
    if (first.current) {
      first.current = false;
      return;
    }
    sfx.menu(open);
    if (open) {
      // grows out of the button it was opened from
      gsap.set(p, { display: "flex", transformOrigin: "100% 100%" });
      gsap.fromTo(p, { scale: 0.86, y: 24, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.45, ease: "expo.out", overwrite: true });
      // don't throw the keyboard up on phones
      if (!window.matchMedia("(pointer: coarse)").matches) input.current?.focus({ preventScroll: true });
    } else {
      gsap.to(p, { scale: 0.92, y: 16, opacity: 0, duration: 0.22, ease: "power2.in", overwrite: true, onComplete: () => gsap.set(p, { display: "none" }) });
      if (p.contains(document.activeElement)) chip.current?.focus({ preventScroll: true });
    }
  }, [open]);

  const follow = useCallback(() => {
    const b = body.current;
    // keep the newest question at the top so a long answer reads from its start
    const e = b?.lastElementChild as HTMLElement | null;
    if (b && e) b.scrollTop = e.offsetTop - b.offsetTop - 14;
  }, []);

  const run = (raw: string) => {
    const q = raw.trim();
    if (!q) return;
    hist.current.unshift(q);
    hi.current = -1;
    setVal("");
    const say = (reply: Reply) => setLog((l) => [...l.slice(-30), { id: id.current++, q, reply }]);
    const cmd = q.toLowerCase().replace(/^\//, "");

    // the classic commands still work
    if (cmd === "clear") return setLog([HELLO]);
    if (cmd === "exit" || cmd === "close") return setOpen(false);
    if (cmd === "help")
      return say({
        text: 'Just ask normally, like "what are you building?" or "do you know Docker?". Shortcuts: goto <section>, sound on, sound off, clear, exit.',
        next: ["Who are you?", "What are you working on?"],
      });
    if (/^(sound (on|off)|mute|unmute)$/.test(cmd)) {
      const on = cmd === "sound on" || cmd === "unmute";
      sfx.setEnabled(on);
      return say({ text: on ? "Sound is on." : "Sound is off." });
    }
    if (/^(sudo|rm)\b/.test(cmd)) {
      sfx.glitch();
      return say({ text: "Nice try. That permission stays with me.", next: ["How can I contact you?"] });
    }
    if (cmd === "whoami") return say(ask("who are you"));

    const reply = ask(q);
    say(reply);
    if (reply.goto) {
      const to = reply.goto;
      setTimeout(() => {
        setOpen(false);
        go(`#${to}`, to === "top" ? "Home" : to);
      }, 650);
    }
  };

  return (
    <>
      <button
        ref={chip}
        className={`term-chip mono small ${booted ? "is-in" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="ask"
      >
        <kbd>{open ? "✕" : "/"}</kbd> {open ? "close" : "ask me"}
      </button>
      <div className="term" id="ask" ref={panel} role="dialog" aria-label={`Ask ${profile.firstName} anything`} style={{ display: "none" }}>
        <div className="term__bar mono small">
          <span className="term__id">
            <img src={avatar.src} alt="" width={26} height={26} loading="lazy" /> ask {profile.handle} <i />
          </span>
          <button onClick={() => setOpen(false)} aria-label="esc, close">
            esc ✕
          </button>
        </div>

        <div className="term__body mono" data-lenis-prevent ref={body}>
          {log.map((e, i) => (
            <div className="term__entry" key={e.id}>
              {e.q && (
                <p className="term__q">
                  <span className="accent">❯</span> {e.q}
                </p>
              )}
              <Answer reply={e.reply} last={i === log.length - 1} onAsk={run} onGrow={follow} />
            </div>
          ))}
        </div>

        <div className="term__foot">
          <button className="term__toggle mono" onClick={() => setQuick((v) => !v)} aria-expanded={quick}>
            {quick ? "hide" : "show"} quick questions
          </button>
          {quick && (
            <div className="term__quick mono">
              {QUICK.map((x) => (
                <button key={x.label} onClick={() => run(x.q)}>
                  {x.label}
                </button>
              ))}
            </div>
          )}
          <form
            className="term__prompt mono"
            onSubmit={(e) => {
              e.preventDefault();
              run(val);
            }}
          >
            <span className="accent">❯</span>
            <input
              ref={input}
              value={val}
              maxLength={200}
              placeholder="Ask me anything…"
              onChange={(e) => setVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
                e.preventDefault();
                hi.current = Math.max(-1, Math.min(hist.current.length - 1, hi.current + (e.key === "ArrowUp" ? 1 : -1)));
                setVal(hist.current[hi.current] ?? "");
              }}
              spellCheck={false}
              autoComplete="off"
              aria-label="Your question"
            />
            <button type="submit" aria-label="Ask">
              <Icon name="arrowUp" size={16} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

/** Types the reply out, then shows follow-up questions under the newest one. */
function Answer({ reply, last, onAsk, onGrow }: { reply: Reply; last: boolean; onAsk: (q: string) => void; onGrow: () => void }) {
  const [n, setN] = useState(0);
  const { text } = reply;
  const done = n >= text.length;

  useEffect(() => {
    if (calm()) {
      setN(text.length);
      return;
    }
    // finishes in about a second whatever the length
    const step = Math.max(2, Math.ceil(text.length / 45));
    let i = 0;
    const t = setInterval(() => {
      i += step;
      setN(i);
      if ((i / step) % 3 === 0) sfx.keyTick();
      if (i >= text.length) clearInterval(t);
    }, 24);
    return () => clearInterval(t);
  }, [text]);

  useEffect(() => {
    if (last) onGrow();
  }, [n, last, onGrow]);

  return (
    <>
      <p className="term__a" aria-hidden onClick={() => setN(text.length)}>
        {text.slice(0, n)}
        {!done && <b className="term__caret" />}
      </p>
      <p className="sr-only" aria-live="polite">
        {text}
      </p>
      {reply.view && done && <Card view={reply.view} onAsk={onAsk} />}
      {last && done && reply.next && (
        <div className="term__next">
          {reply.next.map((q) => (
            <button key={q} onClick={() => onAsk(q)}>
              {q}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function Card({ view, onAsk }: { view: View; onAsk: (q: string) => void }) {
  switch (view.kind) {
    case "projects":
      return (
        <div className="term__grid">
          {view.items.map((p) => (
            <button key={p.title} className="term__proj" style={{ "--h": p.hue } as React.CSSProperties} onClick={() => onAsk(`Tell me about ${p.title}`)}>
              <small>{p.year}</small>
              <strong>{p.title}</strong>
              <span>{p.kind}</span>
            </button>
          ))}
        </div>
      );
    case "project":
      return (
        <div className="term__proj term__proj--one" style={{ "--h": view.item.hue } as React.CSSProperties}>
          <small>{view.item.year}</small>
          <strong>{view.item.title}</strong>
          <span className="term__tags">
            {view.item.stack.map((s) => (
              <i key={s}>{s}</i>
            ))}
          </span>
          {view.item.href.startsWith("http") && (
            <a href={view.item.href} target="_blank" rel="noreferrer">
              Visit {view.item.title} <Icon name="external" size={13} />
            </a>
          )}
        </div>
      );
    case "skills":
      return (
        <dl className="term__skills">
          {view.groups.map((g) => (
            <div key={g.group}>
              <dt>{g.group}</dt>
              <dd className="term__tags">
                {g.items.map((s) => (
                  <i key={s}>{s}</i>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      );
    case "journey":
      return (
        <ol className="term__journey">
          {timeline.map((t) => (
            <li key={t.title}>
              <small>{t.when}</small>
              {t.title}
            </li>
          ))}
        </ol>
      );
    case "contact":
      return (
        <div className="term__links">
          {profile.socials.slice(0, 5).map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              <Icon name={s.icon} size={15} /> {s.label}
            </a>
          ))}
        </div>
      );
    case "email":
      return (
        <div className="term__links">
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent(view.subject)}`}>
            <Icon name="mail" size={15} /> Email me this question
          </a>
        </div>
      );
  }
}
