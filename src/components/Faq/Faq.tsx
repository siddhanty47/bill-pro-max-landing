import type { ReactNode } from "react";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/site";
import styles from "./Faq.module.css";

/** Answers must stay true to the app, the terms and the privacy policy. */
const QUESTIONS: ReadonlyArray<{ q: string; a: ReactNode }> = [
  {
    q: "Is it free?",
    a: "Yes. Bill Pro Max is free to use today. If we add paid plans, we will tell you first.",
  },
  {
    q: "Who is it for?",
    a: "For people who give scaffolding on rent: pipes, planks, props, cuplock, couplers and similar material.",
  },
  {
    q: "Does it work on my phone?",
    a: "Yes. It works on any phone or computer with internet. You can add it to your home screen like an app.",
  },
  {
    q: "Does it make GST bills?",
    a: "Yes. It counts the rent day by day and adds CGST and SGST, or IGST. You can download the bill as a PDF.",
  },
  {
    q: "My challans are on paper. Can I still use it?",
    a: "Yes. Take a photo of the challan. The app reads it and fills the details. You check it and save.",
  },
  {
    q: "I already have material at sites. How do I start?",
    a: "Add each site, the material there and the old balance. Then start making new challans.",
  },
  {
    q: "Can my staff use it?",
    a: "Yes. Give each person their own login. You choose what they can see and change.",
  },
  {
    q: "Is my data safe?",
    a: (
      <>
        Each business&apos;s data is kept separate. Only people you invite can open your business. We
        back it up every day. See <a href="/security/">how we protect it</a>.
      </>
    ),
  },
  {
    q: "I need help. What do I do?",
    a: (
      <>
        Read our <a href="/docs/">simple guides</a>, message us on{" "}
        <a href={WHATSAPP_URL} target="_blank" rel="noopener">
          WhatsApp
        </a>
        , or write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </>
    ),
  },
];

/** Plain `<details>`: every answer is in the HTML and opens without JavaScript. */
export default function Faq() {
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <h2 id="faq-title" className={`heading ${styles.title}`}>
        Have a <span className="word">question?</span>
      </h2>
      {QUESTIONS.map(({ q, a }, i) => (
        <details key={q} className={styles.item} open={i === 0}>
          <summary>
            <span className={styles.sign} aria-hidden="true" />
            <h3>{q}</h3>
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
