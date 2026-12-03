"use client";

import { useEffect, type RefObject } from "react";
import { countUp, formatNumber, prefersReducedMotion, type NumberFormat } from "./motion";

/**
 * One-time reveal for a mock app screen.
 *
 * The server renders the finished state, so the page reads correctly without
 * JavaScript and for crawlers. On mount (while the screen is still off view)
 * this arms it: adds `armedClass`, which CSS uses to hide or zero things, and
 * resets every `[data-to]` number to 0. When `threshold` of it is visible it
 * swaps to `playClass`, counts the numbers up once and calls `onPlay`.
 * Reduced motion skips all of it and leaves the finished state.
 */
export function useReveal(
  ref: RefObject<HTMLElement | null>,
  {
    armedClass,
    playClass,
    threshold = 0.4,
    countMs = 1400,
    countDelay = 0,
    onArm,
    onPlay,
  }: {
    armedClass: string;
    playClass: string;
    threshold?: number;
    countMs?: number;
    countDelay?: number;
    /** Put the screen in its start state (e.g. clear text that will be typed in). */
    onArm?: (el: HTMLElement) => void;
    onPlay?: (el: HTMLElement) => (() => void) | void;
  },
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const numbers = Array.from(el.querySelectorAll<HTMLElement>("[data-to]"));
    const reset = () =>
      numbers.forEach((n) => {
        n.textContent = formatNumber(0, (n.dataset.format as NumberFormat) || "inr");
      });
    el.classList.add(armedClass);
    reset();
    onArm?.(el);

    const cleanups: Array<() => void> = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        el.classList.add(playClass);
        const timer = window.setTimeout(() => {
          numbers.forEach((n, i) => {
            const to = Number(n.dataset.to);
            const format = (n.dataset.format as NumberFormat) || "inr";
            cleanups.push(
              countUp(to, countMs + i * 90, (v) => {
                n.textContent = formatNumber(v, format);
              }),
            );
          });
        }, countDelay);
        cleanups.push(() => window.clearTimeout(timer));
        const extra = onPlay?.(el);
        if (extra) cleanups.push(extra);
      },
      { threshold },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cleanups.forEach((c) => c());
    };
    // Options are static per component; re-running would re-arm a played screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}
