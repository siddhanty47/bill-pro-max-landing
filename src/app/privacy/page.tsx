import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage/LegalPage";
import { CONTACT_CITY, CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy | Bill Pro Max",
  description:
    "What Bill Pro Max collects, why, who processes it, how long it is kept and how to get your data or delete it.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="1 January 2027"
      intro="Bill Pro Max keeps the records of your rental business: parties, sites, stock, challans, bills and payments. This page explains what we collect, why we need it, who helps us run the service and what you can ask us to do with your data."
    >
      <h2>Who we are</h2>
      <p>
        Bill Pro Max is a web app for scaffolding and equipment rental businesses in India, available at
        app.billpromax.com. We are in {CONTACT_CITY}, India. In this policy, &quot;we&quot; means the team that runs Bill Pro Max and
        &quot;you&quot; means the person or business using it. For any privacy question, write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or call {CONTACT_PHONE}.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Your account:</strong> name, email address, phone number if you add one, and your
          sign-in details. If you sign in with Google, we receive your name, email and profile photo
          from Google.
        </li>
        <li>
          <strong>Your business records:</strong> business details such as GSTIN and address, your
          parties and their sites, agreements and rates, stock, challans, bills, payments, employees and
          team members. You enter this data, and it stays yours.
        </li>
        <li>
          <strong>Photos and files you upload:</strong> for example, a photo of a handwritten challan
          you want the app to read.
        </li>
        <li>
          <strong>WhatsApp, if you connect it:</strong> your WhatsApp number, profile name and account
          id, and the messages, photos and voice notes you send us there.
        </li>
        <li>
          <strong>Usage and device data:</strong> basic logs such as IP address, browser, pages
          requested and errors. We use them to keep the service secure and working.
        </li>
      </ul>
      <p>This website (billpromax.com) does not use advertising or tracking cookies.</p>

      <h2>Why we use it</h2>
      <ul>
        <li>To run the app: sign you in, store your records, calculate rent and GST, and make bills, statements and PDFs.</li>
        <li>To send what you ask us to send, such as invitations, bills or statements by email or WhatsApp.</li>
        <li>To answer you on WhatsApp and send the alerts you choose, if you connect your number.</li>
        <li>To keep the service safe: prevent misuse, fix errors and keep an audit trail of changes inside your business.</li>
        <li>To reply when you contact us.</li>
      </ul>
      <p>We do not sell your data and we do not use your business records for advertising.</p>

      <h2>Who processes it for us</h2>
      <p>We use a small number of service providers. Each one only gets what it needs to do its job:</p>
      <ul>
        <li><strong>Sign-in:</strong> Supabase, and Google if you choose Google sign-in.</li>
        <li><strong>Hosting, database and file storage:</strong> our servers, a managed MongoDB database and cloud file storage.</li>
        <li><strong>Email:</strong> Resend.</li>
        <li>
          <strong>WhatsApp:</strong> Meta, through the WhatsApp Business platform. Messages between you and
          us on WhatsApp pass through Meta, which handles them under its own terms.
        </li>
        <li>
          <strong>AI features:</strong> OpenAI and Anthropic. When you scan a challan photo or ask the
          assistant something, in the app or on WhatsApp, the photo, voice note or question and the records needed to answer it are sent to
          them to produce the result. Under their API terms they do not use this data to train their models.
        </li>
        <li><strong>GSTIN lookup:</strong> a GST data provider, when you look up a GSTIN.</li>
      </ul>
      <p>Some of these providers may store data outside India. We only use providers that protect it under their own security and privacy commitments.</p>

      <h2>Sharing inside and outside your business</h2>
      <p>
        People you invite to your business can see its records, limited by the role you give them. When
        you create a share link for a party&apos;s statement, anyone with that link can view that
        statement until you turn the link off. We share data with authorities only when the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your records while your account is active, because bills and payments are business
        records you may need for years. If you ask us to delete your account, we delete your data within
        30 days, apart from what the law requires us to keep, and backups that expire on their own cycle.
      </p>
      <p>
        If you connect WhatsApp, we delete each chat 90 days after its last message. The copy on your
        phone stays until you delete it. You can disconnect at any time in the app, under Profile.
      </p>

      <h2>Your rights</h2>
      <p>
        Under India&apos;s Digital Personal Data Protection Act, 2023, you can ask us to see the personal
        data we hold about you, correct it, delete it, or withdraw consent. You can also ask for an export
        of your business records. Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we
        will reply within 30 days. If you are not satisfied, you can complain to the Data Protection Board of India.
      </p>

      <h2>Security</h2>
      <p>
        Connections to the app are encrypted, passwords are handled by our sign-in provider and never
        stored by us, and every business&apos;s data is kept separate and checked against each
        user&apos;s role. No system is perfectly secure, so please keep your password private and tell
        us at once if you suspect misuse.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we change this policy in a way that matters, we will update the date at the top and tell
        account owners by email or in the app before the change takes effect.
      </p>
    </LegalPage>
  );
}
