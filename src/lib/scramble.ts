const GLYPHS = "!<>-_\\/[]{}—=+*^?#01アイウエオカキクケコ$%&@";

import { sfx } from "./sfx";

type Opts = { duration?: number; onTick?: () => void; onDone?: () => void; silent?: boolean };

const running = new WeakMap<HTMLElement, number>();

/** Decode-style text scramble that resolves left to right into `text`. */
export function scrambleTo(el: HTMLElement, text: string, opts: Opts = {}) {
  // every decode "types" audibly unless told otherwise
  const { duration = 0.8, onDone, silent = false } = opts;
  const onTick = opts.onTick ?? (silent ? undefined : () => sfx.keyTick());
  const prev = running.get(el);
  if (prev) cancelAnimationFrame(prev);
  const start = performance.now();
  const from = el.textContent || "";
  const len = Math.max(from.length, text.length);
  let lastTick = 0;

  const frame = (now: number) => {
    const p = Math.min(1, (now - start) / (duration * 1000));
    let out = "";
    for (let i = 0; i < len; i++) {
      const reveal = i / len;
      if (p >= reveal + 0.25 || p === 1) out += text[i] ?? "";
      else if (p > reveal * 0.6) {
        const ch = text[i];
        out += ch === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      } else out += from[i] ?? "";
    }
    el.textContent = out;
    if (onTick && now - lastTick > 55) {
      lastTick = now;
      onTick();
    }
    if (p < 1) running.set(el, requestAnimationFrame(frame));
    else {
      running.delete(el);
      onDone?.();
    }
  };
  running.set(el, requestAnimationFrame(frame));
}
