/** Reads the accent colour from CSS (--accent-rgb) so canvases match the theme. */
export function accentRGB(): [number, number, number] {
  if (typeof window === "undefined") return [143, 125, 255];
  const v = getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb");
  const p = v.split(",").map((n) => parseInt(n.trim(), 10));
  return p.length === 3 && p.every((n) => !isNaN(n)) ? (p as [number, number, number]) : [143, 125, 255];
}

export const rgba = (c: [number, number, number], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

/** phones / tablets / touch: use the lighter rendering path (fewer pixels, no expensive filters) */
export function lite(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse), (max-width: 899px)").matches;
}
