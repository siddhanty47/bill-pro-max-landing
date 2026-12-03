import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import type { Section } from "@/lib/docs/content";
import styles from "./Docs.module.css";

type Crumb = { href: string; text: string };

type Props = {
  sections: Section[];
  /** Current page href, highlighted in the sidebar. */
  current: string;
  crumbs: Crumb[];
  /** Right-hand column (e.g. "On this page"); hidden on narrow screens. */
  aside?: React.ReactNode;
  children: React.ReactNode;
};

/** Light docs layout: sidebar of every section and guide, the page, and an optional aside. */
export default function DocsShell({ sections, current, crumbs, aside, children }: Props) {
  const nav = (
    <nav aria-label="Guides" className={styles.nav}>
      {sections.map((s) => (
        <div key={s.slug} className={styles.navGroup}>
          <a href={s.href} className={styles.navSection} aria-current={current === s.href ? "page" : undefined}>
            {s.title}
          </a>
          <ul>
            {s.docs.map((d) => (
              <li key={d.slug}>
                <a href={d.href} aria-current={current === d.href ? "page" : undefined}>
                  {d.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <>
      <Navbar theme="light" />
      <div className={styles.page} data-nav-theme="light">
        <div className={styles.layout}>
          <aside className={styles.sidebar}>{nav}</aside>
          <main className={styles.main}>
            <details className={styles.mobileNav}>
              <summary>All guides</summary>
              {nav}
            </details>
            <ol className={styles.crumbs} aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <li key={c.href}>
                  {i < crumbs.length - 1 ? <a href={c.href}>{c.text}</a> : <span aria-current="page">{c.text}</span>}
                </li>
              ))}
            </ol>
            {children}
          </main>
          {aside ? <aside className={styles.aside}>{aside}</aside> : null}
        </div>
      </div>
      <Footer />
    </>
  );
}
