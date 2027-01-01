import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage/LegalPage";
import { PRIVACY_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security | Bill Pro Max",
  description:
    "How Bill Pro Max protects your business records: separate data, roles, encrypted daily backups, and how to report a problem.",
  alternates: { canonical: "/security/" },
};

const mail = <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>;

/** Only what is true and checked today. No server names, versions or settings. */
export default function SecurityPage() {
  return (
    <LegalPage
      title="Security"
      updated="1 January 2027"
      intro="Your bills, payments and parties are your business. This is how we protect them, and what you can do to help."
    >
      <h2>Your data stays yours</h2>
      <ul>
        <li>Each business&apos;s records are kept separate. The server checks who you are and which business you belong to each time.</li>
        <li>You choose a role for each person you invite. The server checks the role too, not only the screen.</li>
        <li>The app keeps a history of changes, so you can see who changed a record and when.</li>
        <li>You can turn off a share link at any time. It stops working at once.</li>
      </ul>

      <h2>Sign-in</h2>
      <ul>
        <li>You can sign in with Google, or with an email address that you have confirmed.</li>
        <li>We never see or store your password. Our sign-in provider keeps it in a protected form.</li>
      </ul>

      <h2>Storage and backups</h2>
      <ul>
        <li>The connection between your device and the app is encrypted.</li>
        <li>Your records are backed up every day. Backups are encrypted and kept with a different company from the database.</li>
        <li>We have practised restoring a backup, so we know it works.</li>
      </ul>

      <h2>The AI assistant</h2>
      <ul>
        <li>It works only inside your business, and only for the owner and managers.</li>
        <li>It asks you before bigger changes, such as money, stock or bills.</li>
        <li>Your data is not used to train AI models. Our <a href="/privacy/">privacy policy</a> says what is sent.</li>
      </ul>

      <h2>How we test</h2>
      <p>
        Every update is tested automatically before it goes live. The tests check that one business
        cannot open another&apos;s records and that each role can do only what it should.
      </p>

      <h2>What you can do</h2>
      <ul>
        <li>Give each person their own login. Do not share one.</li>
        <li>Give each person only the role they need, and remove people who leave.</li>
        <li>Use a long password that you do not use anywhere else.</li>
        <li>Send share links only to the client they are for, and turn off old ones.</li>
      </ul>
      <p>We will never ask for your password or OTP.</p>

      <h2>Report a problem</h2>
      <p>
        Did you find a security problem, or do you think someone else is using your account? Write to{" "}
        {mail}. Tell us what you saw and how to repeat it. We will reply within 3 working days.
      </p>
      <p>
        If you test, use only your own account and business. Do not open or change other people&apos;s
        data, do not overload the app, and give us time to fix the problem before you tell others. If
        you follow this, we will not take legal action against you. We do not pay rewards.
      </p>
    </LegalPage>
  );
}
