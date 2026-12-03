"use client";

import { useRef } from "react";
import { useReveal } from "@/lib/useReveal";
import { formatNumber } from "@/lib/motion";
import styles from "./HeroDashboard.module.css";

const NAV = ["Dashboard", "Challans", "Bills", "Payments", "Parties", "Inventory", "Reports"];

const KPIS = [
  { label: "Billed this month", to: 842300, format: "inr", note: "+8% on Oct" },
  { label: "Collected this month", to: 610500, format: "inr", note: "+5% on Oct" },
  { label: "Rent per day", to: 28450, format: "inr", note: "across 46 sites" },
  { label: "Stock on rent", to: 72, format: "pct", note: "of 14,280 pieces" },
  { label: "Active sites", to: 46, format: "int", note: "3 new this month" },
] as const;

const MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
/** Collected per month (lakh); bar heights for "billed" live in CSS (.b1–.b12). */
const COLLECTED = [4.6, 5.0, 5.3, 6.5, 6.0, 5.1, 5.2, 6.0, 6.4, 6.6, 6.9, 6.1];
const CHART_MAX = 9.2;
const COLLECTED_PATH =
  "M" +
  COLLECTED.map(
    (v, i) => `${(((i + 0.5) / 12) * 100).toFixed(2)},${(100 - (v / CHART_MAX) * 100).toFixed(2)}`,
  ).join(" L");

const STOCK = [
  ["Cuplock vertical 3m", 80],
  ["Ledger 2m", 78],
  ["MS pipe 3m", 68],
  ["Steel plank 2m", 63],
  ["Coupler", 55],
] as const;

/**
 * Static picture of the app's dashboard. Numbers, bars and the line grow once
 * when it comes into view, then it stays still.
 */
export default function HeroDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, {
    armedClass: styles.armed,
    playClass: styles.play,
    threshold: 0.6,
    countMs: 1800,
    countDelay: 350,
  });

  return (
    <div
      ref={ref}
      className={styles.dash}
      role="img"
      aria-label="The Bill Pro Max dashboard: billed and collected this month, rent per day, stock on rent, a 12-month billed vs collected chart, stock by item and overdue bills."
    >
      <div className={styles.side}>
        <span className={styles.logo} />
        {NAV.map((n, i) => (
          <span key={n} className={i === 0 ? styles.navOn : styles.navItem} />
        ))}
      </div>
      <div className={styles.main}>
        <div className={styles.head}>
          <p className={styles.h}>Dashboard</p>
          <span className={styles.pill}>This month</span>
          <span className={styles.pill}>All sites</span>
        </div>

        <div className={styles.kpis}>
          {KPIS.map((k) => (
            <div key={k.label} className={styles.kpi}>
              <span className={styles.kLabel}>{k.label}</span>
              <b className={`mono ${styles.kValue}`} data-to={k.to} data-format={k.format}>
                {formatNumber(k.to, k.format)}
              </b>
              <span className={styles.kNote}>{k.note}</span>
            </div>
          ))}
        </div>

        <div className={styles.grid2}>
          <div className={styles.panel}>
            <p className={styles.pTitle}>Billed vs collected</p>
            <p className={styles.pSub}>Last 12 months</p>
            <div className={styles.legend}>
              <span>
                <i className={styles.keyBilled} />
                Billed
              </span>
              <span>
                <i className={styles.keyCollected} />
                Collected
              </span>
            </div>
            <div className={styles.chart}>
              {MONTHS.map((m, i) => (
                <span key={m} className={`${styles.bar} ${styles[`b${i + 1}`]}`} />
              ))}
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d={COLLECTED_PATH} />
              </svg>
            </div>
            <div className={styles.months}>
              {MONTHS.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>

          <div className={styles.panel}>
            <p className={styles.pTitle}>Stock</p>
            <p className={styles.pSub}>Share of each item out at sites</p>
            <div className={styles.stock}>
              {STOCK.map(([name, pct], i) => (
                <div key={name}>
                  <div className={styles.sRow}>
                    <span>{name}</span>
                    <b className="mono">{pct}%</b>
                  </div>
                  <div className={styles.track}>
                    <i className={`${styles.fill} ${styles[`s${i + 1}`]}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={`${styles.panel} ${styles.overdue}`}>
          <p className={styles.pTitle}>Overdue bills</p>
          <div className={styles.odRow}>
            <span className={`mono ${styles.doc}`}>B-128</span>
            <span>Sharma Builders</span>
            <span className={`mono ${styles.amt}`}>₹48,200</span>
            <span className={styles.late}>42 days</span>
          </div>
          <div className={styles.odRow}>
            <span className={`mono ${styles.doc}`}>B-131</span>
            <span>Patil Constructions</span>
            <span className={`mono ${styles.amt}`}>₹36,750</span>
            <span className={styles.late}>28 days</span>
          </div>
        </div>
      </div>
    </div>
  );
}
