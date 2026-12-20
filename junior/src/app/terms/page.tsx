import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms of use" };

// Draft terms. Items in [brackets] must be completed by Lawgistics, and the
// whole page reviewed by counsel, before launch.
export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-14">
      <Link href="/" className="label hover:text-ink">
        Junior by Lawgistics
      </Link>
      <h1 className="mt-6 font-serif text-4xl text-ink">Terms of use</h1>
      <p className="mt-2 text-sm text-muted">Last updated [date]. Draft for review.</p>

      <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ink-2 [&_h2]:mb-2 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc">
        <section>
          <h2>Who we are</h2>
          <p>
            Junior is run by [Lawgistics legal entity name] (&ldquo;Lawgistics&rdquo;, &ldquo;we&rdquo;). These terms apply when you
            use Junior, including the free sample. By using Junior you agree to them.
          </p>
        </section>
        <section>
          <h2>What Junior does</h2>
          <p>
            Junior drafts marketing content for lawyers in Malaysia and Singapore: LinkedIn, Instagram and Facebook posts and
            client newsletters, written from material you give it. Drafts are written with the help of an AI model. Junior
            publishes or sends a draft only after you approve it.
          </p>
        </section>
        <section>
          <h2>You are responsible for what goes out</h2>
          <ul>
            <li>
              Read every draft before you approve it. Drafts can contain mistakes, and Junior&apos;s checks can miss things.
            </li>
            <li>
              Make sure what you publish follows the rules that apply to you, including the publicity rules of the Malaysian Bar
              or the Law Society of Singapore, and any rules of your firm.
            </li>
            <li>Only give Junior material you are allowed to share, and do not give it confidential client information.</li>
            <li>Only add newsletter subscribers who have agreed to hear from you.</li>
          </ul>
        </section>
        <section>
          <h2>Not legal advice</h2>
          <p>
            Junior is a drafting tool. Nothing it produces is legal advice from Lawgistics, and Lawgistics does not act for you or
            your clients.
          </p>
        </section>
        <section>
          <h2>Your content</h2>
          <p>
            You keep the rights in the material you give Junior and in the drafts made from it. You let us store and process them
            only to run Junior for you. How we handle personal data is set out in the{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              privacy notice
            </Link>
            .
          </p>
        </section>
        <section>
          <h2>Connected accounts</h2>
          <p>
            When you connect a LinkedIn, Facebook or Instagram account, you allow Junior to publish the posts you approve and to read
            their likes and comments. You can disconnect an account at any time. Those platforms&apos; own terms also apply.
          </p>
        </section>
        <section>
          <h2>The free sample</h2>
          <p>
            The free sample is one LinkedIn post and one client newsletter, once per email address. It is not published or sent
            for you. We may limit or stop free samples at any time.
          </p>
        </section>
        <section>
          <h2>Fair use</h2>
          <p>
            Do not use Junior to publish anything unlawful, misleading or defamatory, to send unsolicited email, or to interfere
            with the service. We may suspend an account that does.
          </p>
        </section>
        <section>
          <h2>Fees</h2>
          <p>[Plans, prices, billing and refunds to be set out here before launch.]</p>
        </section>
        <section>
          <h2>Liability</h2>
          <p>[Limits of liability to be drafted by counsel.]</p>
        </section>
        <section>
          <h2>Ending your account</h2>
          <p>
            You can close your account at any time. We may close an account that breaks these terms. When an account closes, we
            delete its data as set out in the privacy notice.
          </p>
        </section>
        <section>
          <h2>Changes and governing law</h2>
          <p>
            We will tell you by email before material changes to these terms take effect. These terms are governed by the laws of
            [Malaysia or Singapore, to be decided].
          </p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>Questions about these terms: [contact email].</p>
        </section>
      </div>
    </main>
  );
}
