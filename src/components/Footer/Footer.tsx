import BrandMark from "../shared/BrandMark";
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
      { href: "/docs/challans/delivery-and-return-challans/", text: "Challans" },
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
 * Closing call to action over a softly blurred photo of a desk with Bill Pro
 * Max open (photo: Clay Banks on Unsplash, app screen composited in), then the links.
 */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.visual}>
        <div className={styles.cta}>
          <h2 className={styles.title}>Your whole yard, on one screen.</h2>
          <p className={styles.lede}>
            Challans, bills, stock and dues, kept in one place you can open from any desk or phone.
          </p>
          <a href={SIGNUP_URL} className="btn">
            Start free
          </a>
        </div>
        <picture className={styles.photo}>
          <source
            type="image/webp"
            srcSet="/img/desk-1000.webp 1000w, /img/desk-2000.webp 2000w"
            sizes="(max-width: 820px) 100vw, 70vw"
          />
          <img
            src="/img/desk-2000.jpg"
            srcSet="/img/desk-1000.jpg 1000w, /img/desk-2000.jpg 2000w"
            sizes="(max-width: 820px) 100vw, 70vw"
            width={2000}
            height={1333}
            alt="A desk at night with the Bill Pro Max dashboard open on the screen"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>

      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <span className={styles.brand}>
            <span className={styles.mark}>
              <BrandMark size={18} />
            </span>
            Bill Pro Max
          </span>
          <p className={styles.tagline}>
            Challans, bills, GST and dues for scaffolding and equipment rental businesses.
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
        <span>Desk photo: Clay Banks on Unsplash</span>
      </div>
    </footer>
  );
}
