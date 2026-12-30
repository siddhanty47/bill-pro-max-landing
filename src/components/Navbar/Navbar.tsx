import BrandMark from "../shared/BrandMark";
import { LOGIN_URL } from "@/lib/site";
import styles from "./Navbar.module.css";

/** Floating header; stays at the top while you scroll. */
export default function Navbar() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main">
        <a href="/" className={styles.brand}>
          <span className={styles.mark}>
            <BrandMark animate />
          </span>
          Bill Pro Max
        </a>
        <a href="/#features" className={`${styles.link} ${styles.wide}`}>
          Features
        </a>
        <a href="/#faq" className={`${styles.link} ${styles.wide}`}>
          Questions
        </a>
        <a href="/docs/" className={styles.link}>
          Guides
        </a>
        <a href={LOGIN_URL} className={`btn ${styles.login}`}>
          Log in
        </a>
      </nav>
    </header>
  );
}
