import type { ReactNode } from "react";
import { BILLED, PROFIT, PhoneScreen } from "../AppScreens/AppScreens";
import Icon from "../shared/Icon";
import type { FeatureId } from "./data";
import styles from "./FeaturePicture.module.css";

type Tone = "good" | "warn" | "bad";
type Row = { name: string; note: string; value: string; tone?: Tone };

function Card({ title, chip, children }: { title: string; chip?: string; children: ReactNode }) {
  return (
    <div className={styles.card}>
      <p className={styles.head}>
        {title}
        {chip && <span>{chip}</span>}
      </p>
      {children}
    </div>
  );
}

/** Rows (and the button after them) appear one by one while the tour plays. */
function List({ title, chip, rows, action }: { title: string; chip: string; rows: Row[]; action?: string }) {
  return (
    <Card title={title} chip={chip}>
      {rows.map((r) => (
        <div key={r.name} className={`${styles.row} ${styles.step}`}>
          <span>
            <b>{r.name}</b>
            {r.note}
          </span>
          <b className={r.tone && styles[r.tone]}>{r.value}</b>
        </div>
      ))}
      {action && (
        <div className={`${styles.foot} ${styles.step}`}>
          <span>{action}</span>
        </div>
      )}
    </Card>
  );
}

const MONTHS_SHOWN = 6;
const MAX = 9.2;

function ProfitPicture() {
  const months = BILLED.slice(-MONTHS_SHOWN).map((b, i) => [b, PROFIT.slice(-MONTHS_SHOWN)[i]]);
  return (
    <Card title="Your profit" chip="November">
      <div className={styles.profit}>
        <strong>₹4.29 lakh</strong>
        <span>₹42,000 more than October</span>
        <svg viewBox="0 0 120 100" preserveAspectRatio="none">
          {months.map(([billed, profit], i) => (
            <g key={i}>
              <rect
                className={styles.billed}
                x={i * 20 + 2}
                y={100 - (billed / MAX) * 100}
                width="7.5"
                height={(billed / MAX) * 100}
              />
              <rect x={i * 20 + 10.5} y={100 - (profit / MAX) * 100} width="7.5" height={(profit / MAX) * 100} />
            </g>
          ))}
        </svg>
        <p>
          <span>Billed</span>
          <span>Profit</span>
        </p>
      </div>
    </Card>
  );
}

function AssistantPicture() {
  return (
    <Card title="Assistant">
      <div className={styles.chat}>
        <p className={`${styles.said} ${styles.step}`}>Put Ramesh as transporter in all Patil challans</p>
        <p className={styles.step}>Change 14 challans?</p>
        <p className={`${styles.said} ${styles.step}`}>Yes</p>
        <p className={`${styles.done} ${styles.step}`}>
          <i>
            <Icon name="check" size={16} weight={2.4} />
          </i>
          Done. 14 challans changed.
        </p>
      </div>
    </Card>
  );
}

/** A small drawing of the app for each feature. Decorative: the text beside it says the same. */
export default function FeaturePicture({ id }: { id: FeatureId }) {
  switch (id) {
    case "challan":
      return (
        <List
          title="Delivery challan"
          chip="Baner site"
          action="Save challan"
          rows={[
            { name: "MS pipe 3m", note: "880 left in yard", value: "120" },
            { name: "Steel plank 2m", note: "210 left in yard", value: "30" },
            { name: "Coupler", note: "1,400 left in yard", value: "200" },
          ]}
        />
      );
    case "photo":
      return (
        <List
          title="30 photos"
          chip="28 ready"
          action="Create 28 challans"
          rows={[
            { name: "Sharma Builders", note: "3 items", value: "Ready", tone: "good" },
            { name: "Patil Constructions", note: "5 items", value: "Ready", tone: "good" },
            { name: "Kale Infra", note: "2 items", value: "Which site?", tone: "warn" },
          ]}
        />
      );
    case "bill":
      return (
        <List
          title="GST bill"
          chip="November"
          rows={[
            { name: "Rent", note: "1 to 30 November", value: "₹73,220" },
            { name: "CGST 9%", note: "Added by itself", value: "₹6,590" },
            { name: "SGST 9%", note: "Added by itself", value: "₹6,590" },
            { name: "Total", note: "Sharma Builders, Baner", value: "₹86,400", tone: "good" },
          ]}
        />
      );
    case "payments":
      return (
        <List
          title="Who has to pay"
          chip="₹1,24,300 due"
          action="Send statement"
          rows={[
            { name: "Sharma Builders", note: "42 days late", value: "₹48,200", tone: "bad" },
            { name: "Patil Constructions", note: "12 days late", value: "₹41,900", tone: "warn" },
            { name: "Kale Infra", note: "Not late", value: "₹34,200" },
          ]}
        />
      );
    case "profit":
      return <ProfitPicture />;
    case "assistant":
      return <AssistantPicture />;
    case "staff":
      return (
        <List
          title="Attendance"
          chip="Today"
          rows={[
            { name: "Ravi", note: "Helper", value: "Present", tone: "good" },
            { name: "Suresh", note: "Driver", value: "Present", tone: "good" },
            { name: "Imran", note: "Helper", value: "Absent", tone: "bad" },
            { name: "Salary this month", note: "Counted for you", value: "₹54,500" },
          ]}
        />
      );
    case "mobile":
      return (
        <div className={styles.phone}>
          <div>
            <PhoneScreen />
          </div>
        </div>
      );
  }
}
