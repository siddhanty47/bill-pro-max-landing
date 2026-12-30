import { SIGNUP_URL } from "@/lib/site";
import styles from "./Closing.module.css";

/** Last call to action on the home page. */
export default function Closing() {
  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <h2 className={styles.title}>Make your first challan today.</h2>
        <a href={SIGNUP_URL} className="btnSun">
          Start free
        </a>
      </div>
    </section>
  );
}
