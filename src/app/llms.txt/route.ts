import { getSections } from "@/lib/docs/content";
import { CONTACT_CITY, CONTACT_EMAIL, CONTACT_PHONE, SIGNUP_URL, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt (https://llmstxt.org): a plain markdown summary for AI assistants and crawlers.
 * The guide list is built from content/docs, so it never goes stale.
 */
export function GET() {
  const guides = getSections()
    .map((s) => {
      const lines = s.docs.map((d) => `- [${d.title}](${SITE_URL}${d.href}): ${d.description}`);
      return `### [${s.title}](${SITE_URL}${s.href})\n\n${s.description}\n\n${lines.join("\n")}`;
    })
    .join("\n\n");

  const body = `# Bill Pro Max

> Bill Pro Max is web software for scaffolding and construction equipment rental businesses in India. It turns delivery and return challans into day-wise rent, GST bills, stock levels and party dues, with an AI assistant and photo scanning of handwritten challans.

Bill Pro Max is for businesses that hire out scaffolding (props, plates, pipes, couplers, ladders and similar material) to contractors and builders across many sites. It runs in the browser on desktop and mobile. It works in the browser with no app store install, and is free to use today: sign up at ${SIGNUP_URL}.

## What it does

- **Challans**: delivery and return challans per party and site. Stock out on site is tracked from them automatically.
- **Challan photo scan**: photograph a handwritten challan; the party, site and every item are read, matched to your records and filled in for you to check.
- **Rent billing**: rent is worked out by the day from every delivery and return. Monthly bills for every party in one go, with CGST + SGST or IGST, transport and damage charges.
- **Frozen bills, credit and debit notes**: a sent bill never changes; corrections go on GST credit or debit notes. Financial year close.
- **Payments and dues**: a payment pays the oldest dues by itself; outstanding and overdue amounts, automatic payment reminders.
- **Deposits and expenses**: security deposits and advances held per site, expenses, and cash and bank account balances.
- **Attendance and salary**: mark attendance, approve leave, and pay salaries worked out from pay policies.
- **Reports**: GST sales register, receivables aging, material on rent and more, as PDF, CSV or Excel.
- **Party credit score**: every party gets a score out of 100 from what they owe now and how they paid over the last 12 months (Good, Moderate, Bad or Worst).
- **Customer statement links**: send a party a link to their own statement, so they see what they owe without calling.
- **AI assistant**: ask about your business in plain words, by typing, voice or photo; it can also do the work, on many records at once, and asks before bigger changes.
- **Site transfers and purchases**: move material between two sites, and record new stock bought from suppliers.
- **Quotations, agreements and rates**: send a quotation, then turn it into a per-site rate agreement.
- **Also**: PDF bills, challans and statements; GSTIN lookup; inventory presets for scaffolding items; team roles (owner, manager, staff, accountant, viewer); full audit trail; employee records; business analytics dashboard; global search.

## Guides

${guides}

## Company

- Website: ${SITE_URL}
- Sign up: ${SIGNUP_URL}
- Contact: ${CONTACT_EMAIL}, phone and WhatsApp ${CONTACT_PHONE}
- Location: ${CONTACT_CITY}, India
- [Privacy policy](${SITE_URL}/privacy/)
- [Terms of service](${SITE_URL}/terms/)
- [Security](${SITE_URL}/security/)
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
