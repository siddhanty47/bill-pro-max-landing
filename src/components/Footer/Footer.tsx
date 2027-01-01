import BrandMark from "../shared/BrandMark";
import WhatsAppMark from "../shared/WhatsAppMark";
import { APP_URL, CONTACT_EMAIL, LOGIN_URL, SIGNUP_URL, WHATSAPP_URL } from "@/lib/site";
import styles from "./Footer.module.css";

const COLUMNS = [
  {
    label: "Product",
    links: [
      { href: "/#features", text: "Features" },
      { href: "/#faq", text: "Questions" },
      { href: SIGNUP_URL, text: "Start free" },
      { href: LOGIN_URL, text: "Log in" },
    ],
  },
  {
    label: "Guides",
    links: [
      { href: "/docs/getting-started/how-it-works/", text: "How it works" },
      {
        href: "/docs/challans/delivery-and-return-challans/",
        text: "Challans",
      },
      { href: "/docs/bills/generate-a-bill/", text: "Rent bills" },
      { href: "/docs/gst/gst-on-scaffolding-rent/", text: "GST on rent" },
      { href: "/docs/", text: "All guides" },
    ],
  },
  {
    label: "Company",
    links: [
      { href: "/#contact", text: "Contact us" },
      { href: APP_URL, text: "Open the app" },
    ],
  },
  {
    label: "Legal",
    links: [
      { href: "/privacy/", text: "Privacy policy" },
      { href: "/terms/", text: "Terms of use" },
      { href: "/security/", text: "Security" },
    ],
  },
];

/** Links footer, the same on every page. */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <span className={styles.brand}>
            <span className={styles.mark}>
              <BrandMark size={18} />
            </span>
            Bill Pro Max
          </span>
          <p className={styles.tagline}>
            Rent, bills and stock for scaffolding rental businesses.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
            {CONTACT_EMAIL}
          </a>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.label} className={styles.col} aria-label={col.label}>
            <p className={styles.colLabel}>{col.label}</p>
            {col.links.map((l) => (
              <a key={l.text} href={l.href}>
                {l.text}
              </a>
            ))}
          </nav>
        ))}
      </div>
      <div className={styles.bottom}>
        <span>&copy; 2027 Bill Pro Max. Made in Greater Noida, India.</span>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener"
          className={styles.social}
          aria-label="Chat with us on WhatsApp"
        >
          <WhatsAppMark size={22} />
        </a>
      </div>
    </footer>
  );
}
