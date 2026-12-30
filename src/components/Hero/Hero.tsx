import { SIGNUP_URL } from "@/lib/site";
import { DesktopScreen, PhoneScreen } from "../AppScreens/AppScreens";
import Icon from "../shared/Icon";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <h1 className={styles.title}>
          Rent, bills and stock. <span className="word">All in one app.</span>
        </h1>
        <p className={styles.lede}>
          For scaffolding rental businesses. You make the challan. The app counts the rent and makes
          the GST bill.
        </p>
        <div className={styles.actions}>
          <a href={SIGNUP_URL} className="btn">
            Start free
          </a>
          <a href="#features" className="btnGhost">
            See features
          </a>
        </div>
        <p className={styles.note}>Works on phone and computer.</p>
      </div>
      <div
        className={styles.panel}
        role="img"
        aria-label="The Bill Pro Max dashboard on a computer and on a phone: profit, bills, money to collect and stock on rent"
      >
        <div className={styles.desktop}>
          <DesktopScreen />
        </div>
        <div className={styles.phone}>
          <div>
            <PhoneScreen />
          </div>
        </div>
        <div className={styles.paid}>
          <span className={styles.tick}>
            <Icon name="check" weight={2.4} />
          </span>
          <p>
            <strong>₹86,400 received</strong>
            Sharma Builders
          </p>
        </div>
      </div>
    </section>
  );
}
