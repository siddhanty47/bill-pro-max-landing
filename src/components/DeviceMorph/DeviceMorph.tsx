"use client";

import { useEffect, useRef } from "react";
import { REDUCED_MOTION_QUERY } from "@/lib/motion";
import { PHASES, frame } from "./timeline";
import { DesktopScreen, PhoneScreen } from "../AppScreens/AppScreens";
import styles from "./DeviceMorph.module.css";

type Props = {
  /**
   * `scroll`: a pinned section; scrolling plays the timeline, then the page moves on.
   * `timed`: fills its parent and plays once on mount (no scrolling needed).
   */
  mode?: "scroll" | "timed";
  /** ms for the timed version */
  duration?: number;
};

/**
 * A phone rises with Bill Pro Max on screen, turns to landscape and becomes a desktop monitor
 * showing the desktop app: the same product on any device. Decorative; drawn with CSS from
 * custom properties that `timeline.ts` computes each frame.
 */
export default function DeviceMorph({ mode = "scroll", duration = 4200 }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const section = sectionRef.current;
    if (!stage) return;
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;

    let w = 0;
    let h = 0;
    const measure = () => {
      w = mode === "scroll" ? window.innerWidth : stage.clientWidth;
      h = mode === "scroll" ? window.innerHeight : stage.clientHeight;
    };
    const apply = (p: number) => {
      const f = frame(p, w, h);
      for (const k in f) stage.style.setProperty(k, f[k as keyof typeof f]);
    };

    let current = 0;
    let raf = 0;
    let running = false;

    // The rise plays while the section scrolls into view (top edge from the bottom of the screen
    // to the top), so the phone is full size the moment the stage pins; the pinned scroll then
    // plays the rest (turn, morph, hold).
    const [, riseEnd] = PHASES.rise;
    const progress = () => {
      if (!section) return 1;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top > 0) return riseEnd * Math.min(1, Math.max(0, 1 - rect.top / vh));
      const len = rect.height - vh;
      if (len <= 0) return 1;
      return riseEnd + (1 - riseEnd) * Math.min(1, -rect.top / len);
    };

    measure();
    stage.dataset.ready = "true";

    if (reduced) {
      // Finished desktop, no pinning or motion
      apply(1);
      const ro = new ResizeObserver(() => {
        measure();
        apply(1);
      });
      ro.observe(stage);
      return () => ro.disconnect();
    }

    if (mode === "timed") {
      apply(0);
      const t0 = performance.now() + 250;
      const tick = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - t0) / duration));
        apply(p);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      const ro = new ResizeObserver(() => {
        measure();
        if (performance.now() - t0 >= duration) apply(1);
      });
      ro.observe(stage);
      return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
      };
    }

    // Scroll: ease toward the scroll position so wheel steps feel smooth; run only while on screen
    current = progress();
    apply(current);
    const loop = () => {
      const target = progress();
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0005) current = target;
      apply(current);
      raf = running ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running && !raf) raf = requestAnimationFrame(loop);
    });
    if (section) io.observe(section);
    const onResize = () => {
      measure();
      apply(current);
    };
    window.addEventListener("resize", onResize);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [mode, duration]);

  const device = (
    <div className={styles.rig}>
      <div className={styles.neck} />
      <div className={styles.base} />
      <div className={styles.device}>
        <div className={styles.screen}>
          <div className={styles.island} />
          <div className={styles.mobile}>
            <PhoneScreen />
          </div>
          <div className={styles.desktop}>
            <DesktopScreen />
          </div>
        </div>
      </div>
    </div>
  );

  if (mode === "timed") {
    return (
      <div ref={stageRef} className={`${styles.stage} ${styles.timed}`} aria-hidden="true">
        <div className={styles.glow} />
        {device}
      </div>
    );
  }

  return (
    <div ref={sectionRef} className={styles.morph}>
      <div
        ref={stageRef}
        className={styles.stage}
        role="img"
        aria-label="Bill Pro Max on a phone turning into the same app on a desktop"
      >
        <div className={styles.glow} />
        <p className={`${styles.line} ${styles.l1}`} aria-hidden="true">
          On your phone at the site.
          <small>Make a challan from anywhere.</small>
        </p>
        <p className={`${styles.line} ${styles.l2}`} aria-hidden="true">
          On your computer at the office.
          <small>The same data, always up to date.</small>
        </p>
        {device}
      </div>
    </div>
  );
}
