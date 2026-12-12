"use client";

import { useEffect, useRef } from "react";
import BrandMark from "../shared/BrandMark";
import { LOGIN_URL } from "@/lib/site";
import styles from "./Navbar.module.css";

/**
 * Fixed header. Clear over the top of the hero, frosted once you scroll, and
 * light while a `[data-nav-theme="light"]` section sits under it. Pass
 * `theme="light"` on pages that start light.
 */
export default function Navbar({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const lightSections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-nav-theme="light"]'),
    );
    let queued = false;
    const update = () => {
      queued = false;
      nav.classList.toggle(styles.scrolled, window.scrollY > 10);
      const mid = nav.offsetHeight / 2;
      const overLight = lightSections.some((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= mid && r.bottom >= mid;
      });
      nav.classList.toggle(styles.light, overLight);
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      // Light pages render the light header up front, so it never flashes dark on load.
      className={`${styles.nav} ${theme === "light" ? styles.light : ""}`}
      aria-label="Main"
    >
      <a href="/" className={styles.brand}>
        <span className={styles.mark}>
          <BrandMark animate />
        </span>
        Bill Pro Max
      </a>
      <a href="/#features" className={styles.link}>
        Features
      </a>
      <a href="/docs/" className={`${styles.link} ${styles.always}`}>
        Guides
      </a>
      <a href={LOGIN_URL} className={styles.login}>
        Log in
      </a>
    </nav>
  );
}
