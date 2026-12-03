"use client";

import { useRef } from "react";
import { useReveal } from "@/lib/useReveal";
import { typeText } from "@/lib/motion";
import s from "./Mocks.module.css";

const FIELDS = [
  ["Party", "Sharma Builders"],
  ["Site", "Baner, Pune"],
  ["Challan number and date", "DC-142 · 28 Nov 2026"],
] as const;

/** A handwritten challan photo is scanned, then the new-challan form fills itself in. */
export default function ScanMock() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, {
    armedClass: s.armed,
    playClass: s.play,
    onArm: (el) => {
      el.querySelectorAll<HTMLElement>("[data-fill]").forEach((f) => {
        f.textContent = "";
      });
    },
    onPlay: (el) => {
      const cancels: Array<() => void> = [];
      el.querySelectorAll<HTMLElement>("[data-fill]").forEach((f, i) => {
        const t = window.setTimeout(() => {
          f.classList.add(s.got);
          cancels.push(typeText(f, f.dataset.fill || "", 380));
        }, 1500 + i * 450);
        cancels.push(() => window.clearTimeout(t));
      });
      return () => cancels.forEach((c) => c());
    },
  });

  return (
    <div
      ref={ref}
      className={s.win}
      role="img"
      aria-label="A photo of a handwritten delivery challan next to the new challan form, filled in from the photo: Sharma Builders, Baner site, MS pipe 3m 120, steel plank 2m 30, cuplock coupler 200."
    >
      <div className={s.bar}>
        <span className={s.winTitle}>New challan</span>
        <span className={s.chip} data-step="6">
          Read from photo · high confidence
        </span>
      </div>
      <div className={`${s.body} ${s.scan}`}>
        <div className={s.photo}>
          <div className={s.paper}>
            <div className={s.paperHead}>Delivery challan No. 142 · 28/11</div>
            <div>Sharma Builders</div>
            <div>Baner site, Pune</div>
            <div className={s.paperLine}>
              <span>MS pipe 3m</span>
              <span>120</span>
            </div>
            <div className={s.paperLine}>
              <span>Plank 2m</span>
              <span>30</span>
            </div>
            <div className={s.paperLine}>
              <span>Coupler</span>
              <span>200</span>
            </div>
          </div>
          <div className={s.sweep} />
        </div>
        <div className={s.form}>
          {FIELDS.map(([label, value]) => (
            <div key={label} className={s.field}>
              <span className={s.label}>{label}</span>
              <div className={`${s.value} ${label.startsWith("Challan") ? "mono" : ""}`} data-fill={value}>
                {value}
              </div>
            </div>
          ))}
          <div className={s.items}>
            <div>
              <span>Item</span>
              <span>Qty</span>
            </div>
            <div data-step="3">
              <span>MS pipe 3m</span>
              <b className="mono">120</b>
            </div>
            <div data-step="4">
              <span>Steel plank 2m</span>
              <b className="mono">30</b>
            </div>
            <div data-step="5">
              <span>Cuplock coupler</span>
              <b className="mono">200</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
