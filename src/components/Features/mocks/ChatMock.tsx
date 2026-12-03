"use client";

import { useRef } from "react";
import { useReveal } from "@/lib/useReveal";
import { typeText } from "@/lib/motion";
import s from "./Mocks.module.css";

const ANSWER =
  "Sharma Builders owes ₹1,24,300 across 3 bills. The oldest, B-128, is 42 days overdue.";

const BILLS = [
  ["B-128", "₹48,200", "42 days overdue", "bad"],
  ["B-135", "₹41,900", "12 days overdue", "warn"],
  ["B-142", "₹34,200", "Not due yet", ""],
] as const;

/** The assistant answers a question about dues, then a customer statement link appears. */
export default function ChatMock() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, {
    armedClass: s.armed,
    playClass: s.play,
    onArm: (el) => {
      el.querySelector(`.${s.a}`)?.classList.add(s.thinking);
    },
    onPlay: (el) => {
      const timers: number[] = [];
      let cancelType = () => {};
      const answer = el.querySelector<HTMLElement>(`.${s.a}`);
      const text = el.querySelector<HTMLElement>(`.${s.answerText}`);
      timers.push(
        window.setTimeout(() => {
          answer?.classList.remove(s.thinking);
          if (!text) return;
          text.textContent = "";
          cancelType = typeText(text, ANSWER, 1300, () => {
            el.querySelectorAll<HTMLElement>(`.${s.listItem}`).forEach((item, i) => {
              timers.push(window.setTimeout(() => item.classList.add(s.on), i * 220));
            });
            timers.push(
              window.setTimeout(() => el.querySelector(`.${s.share}`)?.classList.add(s.on), 900),
            );
          });
        }, 1800),
      );
      return () => {
        timers.forEach((t) => window.clearTimeout(t));
        cancelType();
      };
    },
  });

  return (
    <div
      ref={ref}
      className={s.win}
      role="img"
      aria-label="The assistant answers 'What's the outstanding balance for my top client?': Sharma Builders owes ₹1,24,300 across 3 bills, the oldest 42 days overdue. Beside it, a statement link for Sharma Builders showing billed, paid and balance."
    >
      <div className={s.bar}>
        <span className={s.winTitle}>Assistant</span>
      </div>
      <div className={`${s.body} ${s.chat}`}>
        <div className={s.msgs}>
          <div className={s.q} data-step="0">
            What&apos;s the outstanding balance for my top client?
          </div>
          <div className={s.a} data-step="1">
            <span className={s.dots}>
              <i />
              <i />
              <i />
            </span>
            <span className={s.answerText}>{ANSWER}</span>
            <div className={s.list}>
              {BILLS.map(([no, amt, when, tone]) => (
                <div key={no} className={s.listItem}>
                  <span className={`mono ${s.doc}`}>{no}</span>
                  <span className="mono">{amt}</span>
                  <span className={`${s.chip} ${tone ? s[tone] : ""}`}>{when}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={s.share}>
          <p className={s.shareTitle}>Statement for Sharma Builders</p>
          <div className={`mono ${s.link}`}>app.billpromax.com/s/q7K2…</div>
          <div className={s.stmt}>
            <div>
              <span>Billed</span>
              <b className="mono">₹3,86,400</b>
            </div>
            <div>
              <span>Paid</span>
              <b className="mono">₹2,62,100</b>
            </div>
            <div>
              <span>Balance</span>
              <b className="mono">₹1,24,300</b>
            </div>
          </div>
          <span className={s.chip}>Link copied</span>
        </div>
      </div>
    </div>
  );
}
