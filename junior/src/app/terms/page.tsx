import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/wordmark";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = { title: "Terms of use" };

// Draft terms. The company facts live in lib/legal.ts. The whole page must be
// reviewed by counsel before launch, above all fees, liability and governing law.
export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-14">
      <Wordmark />
      <h1 className="mt-14 font-display text-5xl text-ink">Terms of use</h1>
      <p className="mt-2 text-sm text-muted">Last updated {LEGAL.updated}. Draft for review.</p>

      <div className="mt-10 space-y-8 text-base leading-relaxed text-ink-2 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc">
        <section>
          <h2>Who we are</h2>
          <p>
            Junior is run by {LEGAL.company} (registration number {LEGAL.registration}), of {LEGAL.address} (&ldquo;Lawgistics&rdquo;, &ldquo;we&rdquo;). These terms are the agreement between us and you when you use Junior, including the free drafts. By using Junior you agree to them. If you use Junior for a firm, you confirm you are allowed to agree to them for that firm, and &ldquo;you&rdquo; includes the firm.
          </p>
        </section>
        <section>
          <h2>Who can use Junior</h2>
          <p>
            Junior is for lawyers and law firms, and people working for them, as part of their work. It is not for consumers. Give us accurate details when you sign up, keep access to your email secure, and tell us at {LEGAL.email} if you think someone else has used your account.
          </p>
        </section>
        <section>
          <h2>What Junior does</h2>
          <p>
            Junior drafts marketing content for lawyers in Malaysia and Singapore: LinkedIn, Instagram and Facebook posts and client newsletters, written from material you give it. An AI model writes the drafts. Junior publishes or sends a draft only after you approve it.
          </p>
        </section>
        <section>
          <h2>You are responsible for what goes out</h2>
          <ul>
            <li>Read every draft before you approve it. AI drafts can contain mistakes, including wrong facts or law, and Junior&rsquo;s checks can miss things.</li>
            <li>Make sure what you publish follows the rules that apply to you, including the publicity rules for lawyers in Malaysia or Singapore and any rules of your firm. A passed check in Junior is not a ruling that a post complies.</li>
            <li>Once you approve a post or newsletter, you are its publisher. Deleting it from Junior does not remove it from LinkedIn, Facebook, Instagram or anyone&rsquo;s inbox.</li>
          </ul>
        </section>
        <section>
          <h2>What you give Junior</h2>
          <ul>
            <li>Only give Junior material you are allowed to use and share.</li>
            <li>Do not give it confidential client information or anything covered by legal privilege. Junior tries to remove names, identity numbers and contact details before drafting, but it can miss some.</li>
            <li>Only add newsletter subscribers who have agreed to hear from you, and keep your own record of how they agreed.</li>
          </ul>
        </section>
        <section>
          <h2>Not legal advice</h2>
          <p>
            Junior is a drafting tool. Nothing it produces is legal advice from Lawgistics, and using it does not make you or your clients a client of Lawgistics.
          </p>
        </section>
        <section>
          <h2>Your content and ours</h2>
          <p>
            You keep the rights in the material you give Junior. As between you and us, the drafts made from it are yours to use. You let us store and process both, and pass them to the providers named in the{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              privacy notice
            </Link>, only to run Junior for you. Junior may produce similar wording for someone else, and we cannot promise that a draft is protected by copyright.
          </p>
          <p className="mt-3">
            The Junior software, name and design belong to us. You may use them only by using the service.
          </p>
        </section>
        <section>
          <h2>Connected accounts</h2>
          <p>
            When you connect a LinkedIn, Facebook or Instagram account, you allow Junior to publish the posts you approve and to read their likes and comments where the platform allows it. You can disconnect an account at any time in Settings. Those platforms have their own terms, and they can change, limit or refuse posts without asking us.
          </p>
        </section>
        <section>
          <h2>The free drafts</h2>
          <p>
            Before you sign up you can ask for one LinkedIn post and one client newsletter, once per email address. We email them to you. We do not publish them or send them to anyone else. We may limit or stop free drafts at any time.
          </p>
        </section>
        <section>
          <h2>What you must not do</h2>
          <ul>
            <li>Publish anything unlawful, misleading or defamatory, or that infringes someone else&rsquo;s rights.</li>
            <li>Send unsolicited email.</li>
            <li>Pretend to be someone else, or publish in another lawyer&rsquo;s name without their permission.</li>
            <li>Try to break into, overload or copy the service.</li>
          </ul>
        </section>
        <section>
          <h2>Fees</h2>
          <p>
            Junior is free to use for now. If we start to charge, we will email you the price at least 30 days before. You will not be charged unless you choose a paid plan.
          </p>
        </section>
        <section>
          <h2>If something goes wrong</h2>
          <p>
            We work to keep Junior running, but we do not promise that it will always be available, that a post will go out at an exact minute, or that a draft will be free of mistakes. Check that anything time-sensitive has gone out.
          </p>
          <p className="mt-3">
            To the extent the law allows, we are not liable for lost profits, business or reputation, for action taken by a regulator or professional body over something you approved, or for any loss that neither of us could reasonably have foreseen. Our total liability to you for everything connected with Junior in any 12 months is limited to the fees you paid us in those 12 months or RM 500, whichever is more.
          </p>
          <p className="mt-3">
            Nothing in these terms limits liability for fraud, for death or personal injury caused by negligence, or for anything else that the law does not allow us to limit.
          </p>
        </section>
        <section>
          <h2>Claims by other people</h2>
          <p>
            If someone makes a claim against us because of material you gave Junior, or something you approved for publication, you will cover our reasonable losses and legal costs, except to the extent we caused the problem. We will tell you promptly and will not settle without talking to you first.
          </p>
        </section>
        <section>
          <h2>Ending your account</h2>
          <p>
            You can stop using Junior at any time. To close your account, email {LEGAL.email}. We may suspend or close an account that breaks these terms, and will tell you why unless the law stops us. If we decide to stop running Junior, we will give you at least 30 days&rsquo; notice by email so you can copy your drafts. When an account closes, we delete its data as set out in the{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              privacy notice
            </Link>.
          </p>
        </section>
        <section>
          <h2>Changes to these terms</h2>
          <p>
            We will email you at least 14 days before an important change takes effect. If you do not agree, you can close your account before then.
          </p>
        </section>
        <section>
          <h2>Governing law</h2>
          <p>
            These terms are governed by the laws of Malaysia, and the courts of Malaysia will decide any dispute. Please email us first so we can try to sort it out. If part of these terms cannot be enforced, the rest still applies.
          </p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>
            Questions about these terms: {LEGAL.email}.
          </p>
        </section>
      </div>
    </main>
  );
}
