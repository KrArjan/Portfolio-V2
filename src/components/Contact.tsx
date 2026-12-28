"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { profile } from "@/data/profile";
import { sfx } from "@/lib/sfx";
import { scrambleTo } from "@/lib/scramble";
import Icon from "./Icons";
import { LIMITS, validate, type FieldErrors } from "@/lib/contact";
import { useTurnstile } from "@/lib/turnstile";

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
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [problem, setProblem] = useState("");
  const captcha = useTurnstile(form, "contact");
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

  /** opens the visitor's own email app: used when sending from the site isn't available */
  const mailApp = (d: { name: string; message: string }) => {
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${d.name}`)}&body=${encodeURIComponent(d.message)}`;
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const el = e.currentTarget;
    const raw = Object.fromEntries(new FormData(el));
    const { data, errors: bad } = validate(raw);
    setErrors(bad ?? {});
    setProblem("");
    if (bad) {
      el.querySelector<HTMLElement>(`[name="${Object.keys(bad)[0]}"]`)?.focus();
      return;
    }
    if (!captcha.ready) {
      setProblem(`Opening your email app to send this. If nothing opens, write to ${profile.email}.`);
      return mailApp(data);
    }

    setState("sending");
    sfx.whooshIn();
    const fill = el.querySelector(".transmit__fill");
    gsap.fromTo(fill, { scaleX: 0 }, { scaleX: 0.9, duration: 6, ease: "expo.out", overwrite: true });
    const fail = (msg: string) => {
      gsap.to(fill, { scaleX: 0, duration: 0.4, overwrite: true });
      setState("idle");
      setProblem(msg);
      sfx.glitch();
    };

    try {
      const token = await captcha.token();
      if (!token) return fail("The security check didn't finish. Please try again.");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: raw.website, token }),
        signal: AbortSignal.timeout(20_000),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok) {
        gsap.to(fill, { scaleX: 1, duration: 0.35, ease: "power2.out", overwrite: true });
        setState("sent");
        sfx.success();
        el.reset();
        return;
      }
      if (res.status === 422) {
        setErrors(out.fields ?? {});
        return fail("Please check the highlighted fields.");
      }
      if (res.status === 429) return fail(`That's a lot of messages. Try again in ${Math.max(1, Math.ceil((out.retryAfter ?? 60) / 60))} min, or email me directly.`);
      if (res.status === 403) return fail("The security check failed. Please try again.");
      if (res.status === 503) {
        fail("Opening your email app instead…");
        return mailApp(data);
      }
      fail("Couldn't send it. Your message is still here: try again, or email me directly.");
    } catch {
      fail("No connection. Your message is still here, so try again in a moment.");
    } finally {
      captcha.reset(); // each check is valid for one message only
    }
  };

  const field = (name: keyof FieldErrors) => ({
    name,
    maxLength: LIMITS[name],
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `err-${name}` : undefined,
    onChange: () => errors[name] && setErrors((x) => ({ ...x, [name]: undefined })),
  });
  const error = (name: keyof FieldErrors) =>
    errors[name] && (
      <span className="transmit__err" id={`err-${name}`}>
        {errors[name]}
      </span>
    );

  return (
    <section className="section contact" id="contact" ref={root}>
      <div className="contact__glow" aria-hidden />
      <p className="mono small accent" data-reveal="fade">06 — Open channel</p>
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
            <button className="contact__mail display" onClick={copy}>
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

        <form className="transmit" ref={form} onSubmit={submit} noValidate data-reveal="card" data-dir="right">
          {state === "sent" ? (
            <div className="transmit__done" role="status">
              <Icon name="mail" size={34} />
              <p className="display">Message sent</p>
              <p>Thanks for writing. I usually reply within a day.</p>
              <button
                type="button"
                className="btn mono"
                onClick={() => {
                  setState("idle");
                  gsap.set(".transmit__fill", { scaleX: 0 });
                }}
              >
                Send another
              </button>
            </div>
          ) : (
            <>
              <label>
                <span className="mono small">Your name</span>
                <input {...field("name")} placeholder="Ada Lovelace" autoComplete="name" enterKeyHint="next" />
                {error("name")}
              </label>
              <label>
                <span className="mono small">Your email</span>
                <input {...field("email")} type="email" inputMode="email" placeholder="ada@engine.dev" autoComplete="email" enterKeyHint="next" />
                {error("email")}
              </label>
              <label>
                <span className="mono small">Your message</span>
                <textarea {...field("message")} rows={4} placeholder="Tell me about your project…" />
                {error("message")}
              </label>
              {/* honeypot: hidden from people and screen readers, tempting to bots */}
              <div className="transmit__trap" aria-hidden="true">
                <input name="website" tabIndex={-1} autoComplete="off" />
              </div>
            </>
          )}
          {/* stays mounted between messages so the check can be reused */}
          <div className="transmit__check" ref={captcha.slot} hidden={state === "sent"} />
          {state !== "sent" && (
            <>
              <p className="transmit__problem" role="alert">
                {problem}
              </p>
              <Magnetic strength={0.2}>
                <button className="transmit__btn" type="submit" aria-disabled={state === "sending"}>
                  <span className="transmit__fill" />
                  <span className="transmit__text mono">{state === "sending" ? "Sending…" : "Send message →"}</span>
                </button>
              </Magnetic>
            </>
          )}
        </form>
      </div>

    </section>
  );
}
