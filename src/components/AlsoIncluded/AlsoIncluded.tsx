import styles from "./AlsoIncluded.module.css";

const ITEMS = [
  {
    name: "Full audit trail",
    body: "Who changed what and when, on every party, challan, bill, payment and item.",
  },
  {
    name: "Team roles",
    body: "Owner, manager, staff, accountant and viewer, each seeing only what they should.",
  },
  {
    name: "Employee management",
    body: "Salaries, emergency contacts and roles, kept next to your rental operations.",
  },
  {
    name: "PDF bills & statements",
    body: "Invoices, challans, ledgers and ageing statements, ready to download or email.",
  },
  {
    name: "Business analytics",
    body: "Revenue, outstanding, overdue bills and inventory use on one dashboard.",
  },
  {
    name: "Inventory presets",
    body: "Start from a ready list of scaffolding items with rates already filled in.",
  },
  {
    name: "Payment reminders",
    body: "Overdue bills are flagged daily and reminders go out automatically.",
  },
  {
    name: "GSTIN lookup",
    body: "Enter a GSTIN to pull in the party's registered business details.",
  },
];

/** Crawlable list of the smaller features that don't get their own row. */
export default function AlsoIncluded() {
  return (
    <section className={styles.section} data-nav-theme="light" aria-labelledby="also-included">
      <div className={styles.inner}>
        <h2 id="also-included" className={styles.title}>
          And the rest of the paperwork.
        </h2>
        <ul className={styles.list}>
          {ITEMS.map((it) => (
            <li key={it.name}>
              <h3 className={styles.name}>{it.name}</h3>
              <p className={styles.body}>{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
