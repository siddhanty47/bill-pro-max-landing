import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import styles from "./LegalPage.module.css";

type Props = {
  title: string;
  /** Shown as "Last updated …" under the title. */
  updated: string;
  /** Set when a changed page is published ahead of the day it starts to apply. */
  effective?: string;
  intro: string;
  children: React.ReactNode;
};

/** Light reading page for the privacy policy and terms. */
export default function LegalPage({ title, updated, effective, intro, children }: Props) {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <article className={styles.article}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.updated}>
            Last updated {updated}
            {effective && `. Takes effect on ${effective}`}
          </p>
          <p className={styles.intro}>{intro}</p>
          <div className={styles.prose}>{children}</div>
        </article>
      </main>
      <Footer />
    </>
  );
}
