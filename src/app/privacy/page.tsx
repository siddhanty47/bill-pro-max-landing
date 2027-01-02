import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage/LegalPage";
import { CONTACT_CITY, CONTACT_PHONE, OWNER_NAME, PRIVACY_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy | Bill Pro Max",
  description:
    "What Bill Pro Max collects, why, who processes it, how long it is kept and how to get your data or delete it.",
  alternates: { canonical: "/privacy/" },
};

const mail = <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>;

/**
 * Every sentence must match what the app does. Kept in step with the backend: the 30 days to
 * restore (`BusinessErasureService`), the assistant's keep times (the models' TTLs), the backup
 * schedule (`deploy/backup`), and the services in use.
 */
export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="2 January 2027"
      effective="8 January 2027"
      intro="Bill Pro Max keeps the records of your rental business: parties, sites, stock, challans, bills and payments. This page says what we keep, why, who helps us, how long we keep it, and how you can get it or delete it."
    >
      <h2>Who we are</h2>
      <p>
        Bill Pro Max is a web app for scaffolding and equipment rental businesses in India, at
        app.billpromax.com. It is run by {OWNER_NAME}, in {CONTACT_CITY}, India. In this policy, &quot;we&quot; means{" "}
        {OWNER_NAME}, and &quot;you&quot; means the person or business using the app. For any privacy
        question or complaint, write to {mail} or call {CONTACT_PHONE}.
      </p>

      <h2>What we keep</h2>
      <ul>
        <li>
          <strong>Your account:</strong> your name, email address, and your phone number and photo if
          you add them. If you sign in with Google, we get your name, email and profile photo from Google.
        </li>
        <li>
          <strong>Your business records:</strong> business details such as GSTIN, PAN and address, your
          parties and sites, rates, stock, challans, bills, payments and team members, and a history
          of who changed what.
        </li>
        <li>
          <strong>Employee records, if you add them:</strong> for example contact details, attendance
          and salary.
        </li>
        <li>
          <strong>Your chats with the assistant:</strong> what you typed or said (as text), and its answers.
        </li>
        <li>
          <strong>WhatsApp, if you connect it:</strong> your WhatsApp number, profile name and account
          id, and the messages, photos and voice notes you send us there.
        </li>
        <li>
          <strong>Technical logs:</strong> your IP address, browser, the time and page of each request,
          and errors.
        </li>
      </ul>

      <h2>Data about your clients and employees</h2>
      <p>
        You decide which clients and employees to add and what to write about them. We only store and
        use those records to run the app for you. Please add only what you need, and tell your
        employees that you keep their records here. If one of them writes to us, we will pass the
        request to you.
      </p>

      <h2>Why we use it</h2>
      <ul>
        <li>To run the app: sign you in, keep your records, work out rent and GST, and make bills and reports.</li>
        <li>To send emails: invitations, bills, payment reminders and messages about your account.</li>
        <li>To answer you on WhatsApp and send the alerts you choose, if you connect your number.</li>
        <li>To keep the app safe: stop misuse, fix errors and show who changed what in your business.</li>
        <li>To reply when you write to us.</li>
      </ul>
      <p>We do not sell your data. We do not use it for advertising.</p>

      <h2>Who helps us run the app</h2>
      <p>These companies process data for us. Each gets only what it needs for its job:</p>
      <ul>
        <li><strong>MongoDB Atlas:</strong> the database with your records, in Mumbai, India.</li>
        <li><strong>Supabase:</strong> sign-in: your email, name and protected password, in Singapore.</li>
        <li><strong>Google:</strong> sign-in, if you choose it. The app also loads its fonts from Google.</li>
        <li><strong>Cloudflare:</strong> carries the app&apos;s traffic and stores our encrypted backups.</li>
        <li><strong>Vercel:</strong> delivers this website and the app&apos;s pages.</li>
        <li><strong>Resend:</strong> sends our emails.</li>
        <li><strong>OpenAI:</strong> the AI features, described below.</li>
        <li><strong>gstincheck.co.in:</strong> GSTIN lookup. It gets only the GSTIN you look up.</li>
        <li>
          <strong>Meta:</strong> WhatsApp, if you connect your number or write to us there. Messages
          between you and us pass through Meta, which handles them under its own terms.
        </li>
      </ul>
      <p>
        Some of them store or process data outside India, for example in Singapore or the United States.
      </p>

      <h2>AI features</h2>
      <p>
        These work only when you use them. When you scan a challan, import a list from a PDF or photo,
        ask the assistant something or send it a voice note, in the app or on WhatsApp, we send OpenAI
        that file, photo, question or recording, and the records needed to answer, such as party names,
        items or amounts. When you import an Excel or CSV file whose columns we do not recognise, we send
        only its headings and the shape of a few cells, not what they say.
        The files you bring in while setting up a business are kept so you can check what was read. They
        are deleted when the setup is done, at the latest after 7 days.
      </p>
      <ul>
        <li>OpenAI does not use this data to train its models.</li>
        <li>OpenAI may keep it for up to 30 days to check for misuse, or longer if the law requires.</li>
        <li>We do not keep voice recordings. Photos you send for a group scan are deleted after 24 hours.</li>
      </ul>

      <h2>Who can see your records</h2>
      <p>
        People you invite can see your business&apos;s records, as far as the role you give them
        allows. If you make a share link for a party, anyone who has the link can see that
        party&apos;s statement until you turn the link off. A list of items you save as a preset is
        private unless you choose to show it to all businesses; then every business using the app can
        see and copy its items and rates, without your name. We open your records only to fix a problem
        or help you, or to keep the app safe. We give data to authorities only when the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li><strong>Your records and chats:</strong> as long as your business is in the app.</li>
        <li>
          <strong>A business you delete:</strong> nobody can open it any more. Its owner can restore it
          for 30 days. After that, the app deletes it and everything in it for good.
        </li>
        <li>
          <strong>Your account:</strong> write to us to delete it. We do it within 30 days.
        </li>
        <li>
          <strong>Backups:</strong> daily copies are kept for 14 days and weekly copies for 8 weeks. So
          deleted data is gone from the backups about 8 weeks later. Backups are encrypted and used
          only to recover from a failure.
        </li>
        <li>
          <strong>Details of work the assistant did:</strong> 30 days. <strong>Feedback you send on an
          answer:</strong> 180 days.
        </li>
        <li><strong>Technical logs:</strong> up to 180 days.</li>
      </ul>
      <p>
        We may keep something longer only if the law requires it. The law may also require you to keep
        your bills for some years, so download what you need before you delete a business.
      </p>
      <p>
        If you connect WhatsApp, we delete each chat 90 days after its last message. The copy on your
        phone stays until you delete it. You can disconnect at any time in the app, under Profile.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask us what personal data we hold about you, and ask us to correct it, give you a copy
        or delete it. You can take back your consent, and name someone to use these rights for you if
        you die or cannot use them yourself. Write to {mail} from the email address of your account.
        We will reply within 30 days. If you are not satisfied, you can complain to the Data
        Protection Board of India under the Digital Personal Data Protection Act, 2023.
      </p>

      <h2>Cookies</h2>
      <p>
        We do not use advertising or tracking cookies. The app stores what it needs on your device to
        keep you signed in and to work quickly. This website can show Google&apos;s sign-in box, which
        uses Google&apos;s own cookies.
      </p>

      <h2>Security</h2>
      <p>
        Our <a href="/security/">security page</a> says how we protect your data. No system is
        perfectly safe. If a security problem affects your data, we will tell you and the authorities
        as the law requires.
      </p>

      <h2>Children</h2>
      <p>Bill Pro Max is for businesses. It is not for anyone under 18.</p>

      <h2>Changes to this policy</h2>
      <p>
        If we change this policy in a way that matters, we will change the date at the top and tell
        business owners by email or in the app before the change takes effect.
      </p>
    </LegalPage>
  );
}
