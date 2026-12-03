import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import styles from "./LegalPage.module.css";

type Props = {
  title: string;
  /** Shown as "Last updated …" under the title. */
  updated: string;
  intro: string;
  children: React.ReactNode;
};

/** Light reading page for the privacy policy and terms. */
export default function LegalPage({ title, updated, intro, children }: Props) {
  return (
    <>
      <Navbar theme="light" />
      <main className={styles.page} data-nav-theme="light">
        <article className={styles.article}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.updated}>Last updated {updated}</p>
          <p className={styles.intro}>{intro}</p>
          <div className={styles.prose}>{children}</div>
        </article>
      </main>
      <Footer />
    </>
  );
}
