"use client";

import { useRef } from "react";
import { useReveal } from "@/lib/useReveal";
import { formatINR } from "@/lib/motion";
import s from "./Mocks.module.css";

const BUCKETS = [
  ["m1", "0–30 days past due", "₹48,200", "39%"],
  ["m2", "31–60 days past due", "₹41,900", "34%"],
  ["m3", "61–90 days past due", "₹22,600", "18%"],
  ["m4", "90+ days past due", "₹11,600", "9%"],
] as const;

const PARTIES = [
  ["Patil Constructions", 91, "Good", ""],
  ["Sharma Builders", 68, "Moderate", "warn"],
  ["Mehta Infra", 44, "Bad", "warn"],
  ["Om Sai Developers", 21, "Worst", "bad"],
] as const;

/** The party credit score card from the app, with a short list of other parties' scores. */
export default function CreditMock() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, { armedClass: s.armed, playClass: s.play, countDelay: 200, countMs: 1200 });

  return (
    <div
      ref={ref}
      className={s.win}
      role="img"
      aria-label="Credit score for Sharma Builders: 68 out of 100, Moderate. ₹1,24,300 unpaid, split by days past due. 11 bills paid in the last 12 months, 9 days late on average. Other parties: Patil Constructions 91 Good, Mehta Infra 44 Bad, Om Sai Developers 21 Worst."
    >
      <div className={s.bar}>
        <span className={s.winTitle}>Sharma Builders</span>
        <span className={s.chip}>Credit score</span>
      </div>
      <div className={`${s.body} ${s.credit}`}>
        <div>
          <div className={s.scoreRow}>
            <span>
              <b className={`mono ${s.score}`} data-to={68} data-format="int">
                68
              </b>
              <small className={s.outOf}>/100</small>
            </span>
            <span className={`${s.chip} ${s.warn}`} data-step="2">
              Moderate
            </span>
          </div>
          <p className={s.note}>
            Based on what is unpaid now (60%) and bills paid in the last 12 months (40%).
          </p>
          <div className={s.unpaid}>
            <span>Unpaid now</span>
            <b className="mono" data-to={124300}>
              {formatINR(124300)}
            </b>
          </div>
          <div className={s.meter}>
            {BUCKETS.map(([cls]) => (
              <i key={cls} className={s[cls]} />
            ))}
          </div>
          <ul className={s.buckets}>
            {BUCKETS.map(([cls, label, amt, pct], i) => (
              <li key={cls} data-step={String(i + 4)}>
                <i className={s[cls]} />
                <span>
                  {label} · <span className="mono">{amt}</span> · {pct}
                </span>
              </li>
            ))}
          </ul>
          <p className={s.note} data-step="8">
            11 bills paid in the last 12 months, 9 days late on average.
          </p>
        </div>
        <div className={s.parties}>
          <p className={s.partiesTitle}>Your parties</p>
          {PARTIES.map(([name, score, band, tone], i) => (
            <div key={name} className={s.party} data-step={String(i + 1)}>
              <span>{name}</span>
              <b className="mono">{score}</b>
              <span className={`${s.chip} ${tone ? s[tone] : ""}`}>{band}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
