import type { ReactNode } from "react";
import ScanMock from "./mocks/ScanMock";
import BillMock from "./mocks/BillMock";
import CreditMock from "./mocks/CreditMock";
import ChatMock from "./mocks/ChatMock";
import styles from "./Features.module.css";

type Feature = {
  id: string;
  title: ReactNode;
  body: string;
  points: string[];
  mock: ReactNode;
};

const FEATURES: Feature[] = [
  {
    id: "challan-scan",
    title: (
      <>
        Snap a challan.
        <br />
        It fills itself in.
      </>
    ),
    body: "Take a photo of a handwritten challan. Bill Pro Max reads the party, site and every item, matches them to your records, and hands you a challan to check and save.",
    points: [
      "Reads handwritten delivery and return challans",
      "Matches items to your inventory codes",
      "Flags anything it isn't sure about",
    ],
    mock: <ScanMock />,
  },
  {
    id: "billing",
    title: "Rent and GST, worked out.",
    body: "Every delivery and return becomes rent by the day. Monthly bills come out with CGST and SGST or IGST, transport and damage charges already added.",
    points: [
      "Bill every party in one go",
      "Credit and debit notes when something changes",
      "Sent bills are frozen, so totals never shift",
    ],
    mock: <BillMock />,
  },
  {
    id: "credit-score",
    title: "Know who pays late before the next delivery.",
    body: "Every party gets a credit score out of 100, built from what they owe now and how they paid over the last 12 months. Check it before you send more material to a site.",
    points: [
      "Unpaid amount split by how long it has been due",
      "Average days late on past bills",
      "Good, Moderate, Bad or Worst at a glance",
    ],
    mock: <CreditMock />,
  },
  {
    id: "assistant",
    title: (
      <>
        Ask in plain words.
        <br />
        Share in one link.
      </>
    ),
    body: "Ask the assistant anything about your business, by typing, by voice or with a photo. Send each customer a link to their own statement, so they see what they owe without calling you.",
    points: ["Voice and photo questions", "Customer statement links", "Payments recorded against each bill"],
    mock: <ChatMock />,
  },
];

/** Light band: four alternating rows, each a short pitch beside a picture of the real screen. */
export default function Features() {
  return (
    <section id="features" className={styles.band} data-nav-theme="light" aria-labelledby="features-title">
      <div className={styles.inner}>
        <div className={styles.head}>
          <h2 id="features-title" className={styles.title}>
            Built around the challan.
          </h2>
          <p className={styles.sub}>
            Everything starts with what leaves the yard. Bill Pro Max turns it into stock, bills and
            answers.
          </p>
        </div>

        {FEATURES.map((f, i) => (
          <article
            key={f.id}
            id={f.id}
            className={`${styles.row} ${i % 2 ? styles.flip : ""}`}
            aria-labelledby={`${f.id}-title`}
          >
            <div className={styles.text}>
              <h3 id={`${f.id}-title`} className={styles.rowTitle}>
                {f.title}
              </h3>
              <p className={styles.body}>{f.body}</p>
              <ul className={styles.points}>
                {f.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.visual}>{f.mock}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
