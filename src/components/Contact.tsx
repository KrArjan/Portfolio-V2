"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { profile } from "@/data/profile";
import { sfx } from "@/lib/sfx";
import { scrambleTo } from "@/lib/scramble";
import Icon from "./Icons";

function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className="magnetic"
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        gsap.to(ref.current, {
          x: (e.clientX - r.left - r.width / 2) * strength,
          y: (e.clientY - r.top - r.height / 2) * strength,
          duration: 0.4,
          ease: "power3.out",
        });
      }}
      onPointerLeave={() => gsap.to(ref.current, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.3)" })}
    >
      {children}
    </div>
  );
}

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const mail = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact__big .shead__line", {
        yPercent: 110,
        duration: 1.3,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".contact__big", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {}
    setCopied(true);
    sfx.success();
    if (mail.current) scrambleTo(mail.current, "copied to clipboard ✓", { duration: 0.5 });
    setTimeout(() => {
      setCopied(false);
      if (mail.current) scrambleTo(mail.current, profile.email, { duration: 0.6 });
    }, 1800);
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    sfx.whooshIn();
    const bar = root.current!.querySelector(".transmit__fill");
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.1,
        ease: "power2.inOut",
        onComplete: () => {
          setState("sent");
          sfx.success();
          const subject = encodeURIComponent(`Hello from ${f.get("name") || "your portfolio"}`);
          const body = encodeURIComponent(`${f.get("message") || ""}\n\n— ${f.get("name") || ""} (${f.get("email") || ""})`);
          window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
          setTimeout(() => setState("idle"), 3000);
        },
      }
    );
  };

  return (
    <section className="section contact" id="contact" ref={root}>
      <div className="contact__glow" aria-hidden />
      <p className="mono small accent" data-reveal="fade">05 — Open channel</p>
      <h2 className="contact__big display skew-on-scroll">
        <span className="shead__mask">
          <span className="shead__line">Let&apos;s make</span>
        </span>
        <span className="shead__mask">
          <span className="shead__line">
            something <em>loud.</em>
          </span>
        </span>
      </h2>

      <div className="contact__grid">
        <div className="contact__left" data-reveal="card" data-dir="left">
          <Magnetic>
            <button className="contact__mail display" onClick={copy} data-cursor={copied ? "copied" : "copy"}>
              <Icon name="mail" size={28} className="contact__mailicon" />
              <span ref={mail}>{profile.email}</span>
            </button>
          </Magnetic>
          <ul className="socials">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  <span className="socials__name">
                    <span className="socials__icon">
                      <Icon name={s.icon} size={18} />
                    </span>
                    {s.label}
                  </span>
                  <Icon name="arrow" size={18} className="socials__arrow" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="transmit" onSubmit={submit} data-reveal="card" data-dir="right">
          <label>
            <span className="mono small dim">01 / your name</span>
            <input name="name" required placeholder="Ada Lovelace" autoComplete="name" onKeyDown={() => sfx.type()} />
          </label>
          <label>
            <span className="mono small dim">02 / your email</span>
            <input name="email" type="email" required placeholder="ada@engine.dev" autoComplete="email" onKeyDown={() => sfx.type()} />
          </label>
          <label>
            <span className="mono small dim">03 / the signal</span>
            <textarea name="message" required rows={4} placeholder="Tell me about your project…" onKeyDown={() => sfx.type()} />
          </label>
          <Magnetic strength={0.2}>
            <button className="transmit__btn" type="submit" disabled={state === "sending"} data-cursor="send">
              <span className="transmit__fill" />
              <span className="transmit__text mono">
                {state === "idle" ? "Transmit message →" : state === "sending" ? "Transmitting…" : "Signal sent ✓"}
              </span>
            </button>
          </Magnetic>
        </form>
      </div>

    </section>
  );
}
