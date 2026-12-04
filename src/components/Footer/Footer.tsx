import BrandMark from "../shared/BrandMark";
import DeviceMorph from "../DeviceMorph/DeviceMorph";
import { APP_URL, CONTACT_EMAIL, LOGIN_URL, SIGNUP_URL } from "@/lib/site";
import styles from "./Footer.module.css";

const COLUMNS = [
  {
    label: "Product",
    links: [
      { href: "/#features", text: "Features" },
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
      { href: `mailto:${CONTACT_EMAIL}`, text: "Contact us" },
      { href: APP_URL, text: "Open the app" },
    ],
  },
  {
    label: "Legal",
    links: [
      { href: "/privacy/", text: "Privacy policy" },
      { href: "/terms/", text: "Terms of use" },
    ],
  },
];

/**
 * The links footer. On the home page (`showcase`) the phone-to-desktop scroll animation
 * (DeviceMorph) and the closing call to action come first; guides and legal pages get links only.
 */
export default function Footer({ showcase = false }: { showcase?: boolean }) {
  return (
    <footer
      className={showcase ? styles.footer : `${styles.footer} ${styles.plain}`}
    >
      {showcase && <Showcase />}
      <Links />
    </footer>
  );
}

function Showcase() {
  return (
    <>
      <div className={styles.morph}>
        <DeviceMorph />
      </div>
      <div className={styles.cta}>
        <h2 className={styles.title}>Your whole yard, on any screen.</h2>
        <p className={styles.lede}>
          Phone at the site, desktop at the office. Challans, bills, stock and
          dues, the same everywhere.
        </p>
        <a href={SIGNUP_URL} className="btn">
          Start free
        </a>
      </div>
    </>
  );
}

function Links() {
  return (
    <>
      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <span className={styles.brand}>
            <span className={styles.mark}>
              <BrandMark size={18} />
            </span>
            Bill Pro Max
          </span>
          <p className={styles.tagline}>
            Challans, bills, GST and dues for scaffolding and equipment rental
            businesses.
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
        <span>&copy; 2026 Bill Pro Max. Made in India.</span>
      </div>
    </>
  );
}
