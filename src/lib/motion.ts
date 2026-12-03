/** Small, dependency-free helpers for the page's one-time reveal animations. */

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function clamp(v: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, v));
}

export function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function formatINR(value: number, decimals = 0): string {
  return (
    "₹" +
    value.toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  );
}

/** Animate a number from 0 to `to` over `ms`, calling `onFrame` each frame. Returns a cancel fn. */
export function countUp(
  to: number,
  ms: number,
  onFrame: (value: number) => void,
): () => void {
  let raf = 0;
  const t0 = performance.now();
  const tick = (t: number) => {
    const k = clamp((t - t0) / ms);
    onFrame(to * easeOut(k));
    if (k < 1) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

export type NumberFormat = "inr" | "pct" | "int";

export function formatNumber(value: number, format: NumberFormat): string {
  const n = Math.round(value);
  if (format === "pct") return `${n}%`;
  if (format === "int") return String(n);
  return formatINR(n);
}

/** Type `text` into `el` over `ms`. Returns a cancel fn. */
export function typeText(el: HTMLElement, text: string, ms: number, done?: () => void): () => void {
  let i = 0;
  const step = Math.max(12, ms / Math.max(1, text.length));
  const timer = window.setInterval(() => {
    i += 1;
    el.textContent = text.slice(0, i);
    if (i >= text.length) {
      window.clearInterval(timer);
      done?.();
    }
  }, step);
  return () => window.clearInterval(timer);
}
