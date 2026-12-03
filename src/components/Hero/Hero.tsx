import { SIGNUP_URL } from "@/lib/site";
import HeroDashboard from "./HeroDashboard";
import styles from "./Hero.module.css";

/** Eight blurred challan and bill sheets drifting behind the hero. Placement lives in CSS (.p1–.p8). */
const PAPERS = [
  { id: "p1", bill: false },
  { id: "p2", bill: true },
  { id: "p3", bill: false },
  { id: "p4", bill: true },
  { id: "p5", bill: false },
  { id: "p6", bill: false },
  { id: "p7", bill: false },
  { id: "p8", bill: true },
] as const;

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.papers} aria-hidden="true">
        {PAPERS.map((p) => (
          <span
            key={p.id}
            className={`${styles.paper} ${styles[p.id]} ${p.bill ? styles.bill : ""}`}
          />
        ))}
      </div>
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.copy}>
        <h1 className={styles.title}>Every challan, bill and rupee. In one place.</h1>
        <p className={styles.lede}>
          Bill Pro Max turns your delivery and return challans into rent, GST bills and dues for
          every site. No registers, no loose paper.
        </p>
        <div className={styles.ctas}>
          <a href={SIGNUP_URL} className="btn">
            Start free
          </a>
          <a href="#features" className="btnGhost">
            See how it works
          </a>
        </div>
      </div>

      <div className={styles.stage}>
        <HeroDashboard />
      </div>
    </section>
  );
}
