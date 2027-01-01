import WhatsAppMark from "../shared/WhatsAppMark";
import { CONTACT_CITY, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, WHATSAPP_URL } from "@/lib/site";
import styles from "./Contact.module.css";

/** How to reach a person: WhatsApp first, then phone, email and where we are. */
export default function Contact() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.panel}>
        <div>
          <h2 id="contact-title" className="heading">
            Talk to <span className="word">us.</span>
          </h2>
          <p className={styles.lead}>Need help to start, or stuck somewhere? Send us a message.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener" className={`btn ${styles.chat}`}>
            <WhatsAppMark />
            Chat on WhatsApp
          </a>
        </div>
        <dl className={styles.details}>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </dd>
          </div>
          <div>
            <dt>Where we are</dt>
            <dd>{CONTACT_CITY}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
