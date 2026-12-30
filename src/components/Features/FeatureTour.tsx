"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import Icon from "../shared/Icon";
import { FEATURES } from "./data";
import FeaturePicture from "./FeaturePicture";
import styles from "./Features.module.css";

/**
 * Feature tabs that play one after another. Every feature's text is in the page's HTML from the
 * start (inactive panels are only hidden with CSS), so search engines read all of them.
 *
 * The progress fill is a CSS animation and its end moves to the next tab. It waits while the tour is
 * off screen, hovered or focused, and stops for good once someone picks a tab or presses pause.
 * Reduced motion never starts it.
 */
export default function FeatureTour() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    setPlaying(true);
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.35 });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  // Keep the current pill in view on phones. Moves the row of pills only, never the page.
  useEffect(() => {
    const row = tabsRef.current;
    const tab = row?.children[active] as HTMLElement | undefined;
    if (row && tab) row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  const pick = (i: number) => {
    setActive(i);
    setPlaying(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const last = FEATURES.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    pick(next);
    (tabsRef.current?.children[next] as HTMLElement | undefined)?.focus({ preventScroll: true });
  };

  const rootClass = [styles.tour, playing && styles.playing, !onScreen && styles.waiting].filter(Boolean).join(" ");

  return (
    <div ref={rootRef} className={rootClass}>
      <div className={styles.bar}>
        <div ref={tabsRef} role="tablist" aria-label="Features" className={styles.pills} onKeyDown={onKeyDown}>
          {FEATURES.map((f, i) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              id={`tab-${f.id}`}
              aria-controls={`feature-${f.id}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              className={styles.pill}
              onClick={() => pick(i)}
            >
              <span className={styles.fill} onAnimationEnd={() => setActive((active + 1) % FEATURES.length)} />
              <span className={styles.label}>
                <Icon name={f.icon} size={19} />
                {f.label}
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.toggle}
          aria-label={playing ? "Stop the feature tour" : "Play the feature tour"}
          onClick={() => setPlaying(!playing)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M5 3h3v12H5zM10 3h3v12h-3z" : "M5 3l10 6-10 6z"} />
          </svg>
        </button>
      </div>
      <div className={styles.stage}>
        {FEATURES.map((f, i) => (
          <article
            key={f.id}
            role="tabpanel"
            id={`feature-${f.id}`}
            aria-labelledby={`tab-${f.id}`}
            data-playing={playing && i === active}
            className={i === active ? `${styles.panel} ${styles.on}` : styles.panel}
          >
            <div className={styles.copy}>
              <h3 className={styles.title}>{f.title}</h3>
              <ul className={styles.points}>
                {f.points.map((p) => (
                  <li key={p}>
                    <span className={styles.tick}>
                      <Icon name="check" size={15} weight={2.6} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.picture} aria-hidden="true">
              <FeaturePicture id={f.id} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
