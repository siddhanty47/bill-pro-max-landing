import type { Metadata } from "next";
import DocsShell from "@/components/Docs/DocsShell";
import { getSections } from "@/lib/docs/content";
import styles from "@/components/Docs/Docs.module.css";

export const metadata: Metadata = {
  title: "Guides | Bill Pro Max",
  description:
    "Step-by-step guides for Bill Pro Max: challans, stock, rent bills, GST, payments and the assistant, in plain language.",
  alternates: { canonical: "/docs/" },
};

export default function DocsHome() {
  const sections = getSections();
  return (
    <DocsShell sections={sections} current="/docs/" crumbs={[{ href: "/docs/", text: "Guides" }]}>
      <h1 className={styles.title}>Guides</h1>
      <p className={styles.lede}>
        How to run your rental yard in Bill Pro Max, step by step: from your first challan to GST bills,
        payments and statements.
      </p>
      <div className={styles.sectionGrid}>
        {sections.map((s) => (
          <section key={s.slug} className={styles.card} aria-labelledby={`s-${s.slug}`}>
            <h2 id={`s-${s.slug}`} className={styles.cardTitle}>
              <a href={s.href}>{s.title}</a>
            </h2>
            <p className={styles.cardBody}>{s.description}</p>
            <ul className={styles.cardLinks}>
              {s.docs.map((d) => (
                <li key={d.slug}>
                  <a href={d.href}>{d.title}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </DocsShell>
  );
}
