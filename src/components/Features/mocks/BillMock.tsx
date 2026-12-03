"use client";

import { useRef } from "react";
import { useReveal } from "@/lib/useReveal";
import { formatINR } from "@/lib/motion";
import s from "./Mocks.module.css";

const SUMMARY = [
  ["Rental subtotal", 17100],
  ["Transportation", 1500],
  ["CGST 9%", 1674],
  ["SGST 9%", 1674],
] as const;

/** A monthly bill: line items appear, then the summary counts up to the balance due. */
export default function BillMock() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, { armedClass: s.armed, playClass: s.play, countDelay: 600, countMs: 1100 });

  return (
    <div
      ref={ref}
      className={`${s.win} ${s.billMock}`}
      role="img"
      aria-label="Bill B-142 for Sharma Builders, 1 to 30 November 2026: rental subtotal ₹17,100, transportation ₹1,500, CGST and SGST 9% each, total ₹21,948, paid ₹10,000, balance due ₹11,948."
    >
      <div className={s.bar}>
        <span className={s.winTitle}>Bill</span>
        <span className={`mono ${s.doc}`}>B-142</span>
        <span className={`${s.chip} ${s.warn}`}>Part paid</span>
      </div>
      <div className={s.body}>
        <div className={s.meta}>
          <span>
            Party <b>Sharma Builders</b>
          </span>
          <span>
            Period <b>1 Nov to 30 Nov 2026</b>
          </span>
        </div>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th className={s.narrowHide}>Days</th>
              <th className={s.narrowHide}>Rate</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr data-step="0">
              <td>MS pipe 3m</td>
              <td className="mono">120</td>
              <td className={`mono ${s.narrowHide}`}>30</td>
              <td className={`mono ${s.narrowHide}`}>₹4</td>
              <td className="mono">₹14,400</td>
            </tr>
            <tr data-step="1">
              <td>Steel plank 2m</td>
              <td className="mono">30</td>
              <td className={`mono ${s.narrowHide}`}>30</td>
              <td className={`mono ${s.narrowHide}`}>₹3</td>
              <td className="mono">₹2,700</td>
            </tr>
          </tbody>
        </table>
        <div className={s.sum}>
          {SUMMARY.map(([label, v]) => (
            <div key={label}>
              <span>{label}</span>
              <b className="mono" data-to={v}>
                {formatINR(v)}
              </b>
            </div>
          ))}
          <div className={s.total}>
            <span>Total</span>
            <span className="mono" data-to={21948}>
              {formatINR(21948)}
            </span>
          </div>
          <div>
            <span>Paid</span>
            <b className="mono" data-to={10000}>
              {formatINR(10000)}
            </b>
          </div>
          <div className={s.due}>
            <span>Balance due</span>
            <span className="mono" data-to={11948}>
              {formatINR(11948)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
