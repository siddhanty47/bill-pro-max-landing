import styles from "./AlsoIncluded.module.css";

const ITEMS = [
  { name: "Quotation", body: "Send your rates first." },
  { name: "Site to site", body: "Move material between two sites." },
  { name: "Deposit", body: "Keep it. Return it later." },
  { name: "Purchase", body: "Add new stock you buy." },
  { name: "Reports", body: "Download in PDF or Excel." },
  { name: "Staff login", body: "You choose what they can see." },
];

/** Smaller features that don't get their own place in the tour. */
export default function AlsoIncluded() {
  return (
    <section className={styles.section} aria-labelledby="also-included">
      <h2 id="also-included" className={styles.title}>
        You also get
      </h2>
      <ul className={styles.list}>
        {ITEMS.map((it) => (
          <li key={it.name}>
            <h3>{it.name}</h3>
            <p>{it.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
