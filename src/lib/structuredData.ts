import { CONTACT_EMAIL, CONTACT_PHONE, SIGNUP_URL, SITE_URL } from "./site";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const APP_ID = `${SITE_URL}/#software`;

const DESCRIPTION =
  "Web software for scaffolding and equipment rental businesses: delivery and return challans, day-wise rent, GST bills, payments, party credit scores, stock and an AI assistant.";

/**
 * schema.org JSON-LD for every page (search engines and AI assistants read it).
 * Only describe what is visible on the site; keep it in step with the home page copy.
 */
export const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Bill Pro Max",
      alternateName: "BillProMax",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      email: CONTACT_EMAIL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Greater Noida",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      description: DESCRIPTION,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        areaServed: "IN",
        availableLanguage: ["en"],
      },
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      name: "Bill Pro Max",
      url: SITE_URL,
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "SoftwareApplication",
      "@id": APP_ID,
      name: "Bill Pro Max",
      url: SITE_URL,
      image: `${SITE_URL}/og-image.png`,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Rental billing and inventory software",
      operatingSystem: "Web browser",
      description: DESCRIPTION,
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Scaffolding and construction equipment rental businesses",
      },
      areaServed: "IN",
      featureList: [
        "Delivery and return challans",
        "Photo scan of handwritten challans",
        "Day-wise rent billing",
        "GST bills with CGST, SGST and IGST",
        "Credit and debit notes",
        "Payment tracking and reminders",
        "Security deposits and expenses",
        "Quotations",
        "Attendance and salary",
        "Reports in PDF, CSV and Excel",
        "Material transfer between sites",
        "Supplier purchases",
        "Party credit score",
        "Customer statement links",
        "AI assistant",
        "PDF bills and statements",
        "GSTIN lookup",
        "Team roles and audit trail",
        "Business analytics dashboard",
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        description: "Free to start",
        url: SIGNUP_URL,
      },
      publisher: { "@id": ORG_ID },
    },
  ],
};
