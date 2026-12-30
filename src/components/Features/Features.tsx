import FeatureTour from "./FeatureTour";
import styles from "./Features.module.css";

export default function Features() {
  return (
    <section id="features" className={styles.section} aria-labelledby="features-title">
      <h2 id="features-title" className="heading">
        Everything your <span className="word">rental business</span> needs.
      </h2>
      <p className={styles.lede}>Tap any button to see it.</p>
      <FeatureTour />
    </section>
  );
}
