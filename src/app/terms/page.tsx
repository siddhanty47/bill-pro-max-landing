import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage/LegalPage";
import { CONTACT_EMAIL, OWNER_NAME, PRIVACY_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use | Bill Pro Max",
  description:
    "The rules for using Bill Pro Max: your account, your data, the AI features, acceptable use and our responsibilities.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated="1 January 2027"
      effective="8 January 2027"
      intro={`These terms are the agreement between you and ${OWNER_NAME}, who runs Bill Pro Max ("we"), when you use the app at app.billpromax.com. By creating an account or using the app, you agree to them.`}
    >
      <h2>Your account</h2>
      <ul>
        <li>Give correct details when you sign up and keep your sign-in private. You are responsible for what happens under your account.</li>
        <li>The person who creates a business in the app is its owner and decides who else gets access and with which role.</li>
        <li>Tell us at once at <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a> if you think someone else is using your account.</li>
      </ul>

      <h2>Your data</h2>
      <p>
        The records you enter (parties, challans, bills, payments and the rest) belong to you. You give
        us permission to store and process them only to run the service for you, as described in our{" "}
        <a href="/privacy/">privacy policy</a>. You can download
        reports in the app, ask us for a copy, or delete your business at any time.
      </p>
      <p>
        You are responsible for having the right to keep the details of your clients and employees here.
      </p>

      <h2>Bills, GST and your responsibility</h2>
      <p>
        Bill Pro Max calculates rent, GST and balances from the challans, rates and settings you enter.
        Please check bills before you send them. You remain responsible for your GST filings, tax
        invoices and accounts, and for following the law that applies to your business. The app is a
        tool, not tax or legal advice.
      </p>

      <h2>AI features</h2>
      <p>
        The challan photo scan and the assistant use AI. They can misread handwriting or get an answer
        wrong. Scanned challans are shown to you before they are saved. The assistant can make small
        changes you ask for right away and shows you what it changed; it asks you first for bigger ones,
        such as money, stock or bills. Please check its work.
      </p>

      <h2>Acceptable use</h2>
      <p>Do not use Bill Pro Max to:</p>
      <ul>
        <li>break any law, or store records you have no right to hold;</li>
        <li>try to reach another business&apos;s data, or test, probe or overload the service, except as our <a href="/security/">security page</a> allows;</li>
        <li>copy, resell or reverse engineer the app;</li>
        <li>send spam or misleading messages through the email or share-link features.</li>
      </ul>
      <p>We may suspend an account that breaks these rules, and we will tell you why unless the law prevents it.</p>

      <h2>Price</h2>
      <p>
        Bill Pro Max is free to use today. If we introduce paid plans, we will tell you in advance and you
        can choose whether to continue. We will not charge you for anything you did not agree to.
      </p>

      <h2>Availability</h2>
      <p>
        We work to keep the app running, but we cannot promise it will never be unavailable or free of
        errors. We may change or remove features; if a change removes something
        important, we will give notice where we can.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent the law allows, Bill Pro Max is provided &quot;as is&quot; and we are not liable for
        indirect losses such as lost profit or business. Our total liability for any claim is limited to
        the amount you paid us in the 12 months before the claim.
      </p>

      <h2>Closing your account</h2>
      <p>
        You can stop using the app at any time. The owner can delete a business in its settings and
        restore it for 30 days; after that it is deleted for good. To delete your account, write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We may close accounts
        that break these terms or stay inactive for a long time, after giving notice by email.
      </p>

      <h2>Law and disputes</h2>
      <p>
        These terms are governed by the laws of India. Please write to us first so we can try to sort out
        any problem; if we cannot, the courts of Gautam Buddha Nagar, Uttar Pradesh will have jurisdiction.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        If we change these terms in a way that matters, we will update the date at the top and tell
        account owners before the change takes effect. Continuing to use the app after that means you accept the new terms.
      </p>
    </LegalPage>
  );
}
