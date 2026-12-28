"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";

type Api = {
  render: (el: HTMLElement, o: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Api;
  }
}

const KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
let loading: Promise<Api> | null = null;

const load = () =>
  (loading ??= new Promise<Api>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile")));
    s.onerror = () => {
      loading = null; // let a later attempt try again
      s.remove();
      reject(new Error("turnstile"));
    };
    document.head.append(s);
  }));

/** Cloudflare Turnstile. Nothing is fetched until the visitor gets near the form. */
export function useTurnstile(near: RefObject<HTMLElement | null>, action: string) {
  const slot = useRef<HTMLDivElement>(null);
  const id = useRef<string | null>(null);
  const value = useRef("");
  const waiting = useRef<((t: string) => void)[]>([]);
  const [ready] = useState(!!KEY);

  const settle = useCallback((t: string) => {
    value.current = t;
    if (t) waiting.current.splice(0).forEach((f) => f(t));
  }, []);

  const mount = useCallback(async () => {
    if (!KEY || id.current !== null) return;
    const api = await load();
    if (id.current !== null || !slot.current) return;
    id.current = api.render(slot.current, {
      sitekey: KEY,
      action,
      theme: "dark",
      size: "flexible",
      callback: settle,
      "expired-callback": () => settle(""),
      "error-callback": () => {
        settle("");
        return true; // we show our own message
      },
    });
  }, [action, settle]);

  useEffect(() => {
    const el = near.current;
    if (!KEY || !el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        mount().catch(() => {});
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (id.current !== null) window.turnstile?.remove(id.current);
      id.current = null;
      value.current = "";
    };
  }, [near, mount]);

  return useMemo(
    () => ({
      slot,
      /** false when no site key is configured */
      ready,
      /** the current token, waiting up to 12s for the check to finish */
      token: async () => {
        if (value.current) return value.current;
        await mount().catch(() => {});
        if (id.current === null) return "";
        return new Promise<string>((resolve) => {
          waiting.current.push(resolve);
          setTimeout(() => resolve(""), 12_000);
        });
      },
      reset: () => {
        value.current = "";
        if (id.current !== null) window.turnstile?.reset(id.current);
      },
    }),
    [ready, mount]
  );
}
