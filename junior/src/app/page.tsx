import Link from "next/link";
import { redirect } from "next/navigation";
import { PokeJunior } from "@/components/poke-junior";
import { ThemeToggle } from "@/components/theme-toggle";
import { ButtonLink } from "@/components/ui";
import { getUser } from "@/lib/dal";

const STEPS = [
  ["Paste", "A judgment, your notes, or the voice note you recorded in the car. Junior will not ask which court."],
  ["Ask Junior", "Four drafts in your voice: LinkedIn, an Instagram carousel, Facebook and your newsletter. Not Junior's voice. Junior has been told to keep its opinions to itself."],
  ["Review", "Every draft comes with checks against the publicity rules. Anything flagged gets fixed or ticked off. Junior would rather you caught it than a complaint did."],
  ["Approve", "You approve and pick a time. Junior cannot publish anything without you. It needs a signature, like everyone else at your firm."],
];

const WILL_NOT = [
  ["Call you the leading anything", "No best, top or specialist. Nobody needs a letter about it."],
  ["Promise you will win", "No outcomes, no guarantees. Junior has read the cases and knows how that goes."],
  ["Mention your fees", "Not even a free consultation. Especially not a free consultation."],
  ["Make up facts", "If the judgment does not say it, Junior leaves a [placeholder] and a polite note. It will not guess the date."],
  ["Name your clients", "Junior flags names, IC numbers and phone numbers and removes them before it drafts. Read the result once more anyway. Junior would."],
  ["Post without you", "Every post waits for your approval, and the log records who approved it and when."],
];

const QUESTIONS = [
  [
    "Is Junior a lawyer?",
    "No. It was never called to the Bar and has never been inside a courtroom. It drafts, you decide, and you remain responsible for everything you publish. Every post ends with the line that it is general information only and not legal advice.",
  ],
  [
    "Will it replace my marketing person?",
    "Junior cannot photograph the firm dinner, and it does not know which partner is allergic to LinkedIn. It does write the first draft at 3 a.m. while nobody is watching.",
  ],
  [
    "What if I do not like a draft?",
    "Edit it. Every word is yours to change, and the checks run again as you type. Junior does not sulk.",
  ],
];

export default async function Home() {
  if (await getUser()) redirect("/draft");

  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <span className="flex items-baseline gap-2">
          <span className="font-serif text-2xl text-ink">Junior</span>
          <span className="label">by Lawgistics</span>
        </span>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ButtonLink href="/login" size="sm" variant="secondary">
            Sign in
          </ButtonLink>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pt-10 pb-20 sm:pt-16">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="label mb-4">Marketing for lawyers in Malaysia and Singapore</p>
            <h1 className="font-serif text-5xl leading-[1.05] text-ink sm:text-6xl">
              Finally, a junior who reads the whole judgment.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-2">
              Paste a judgment. Junior writes your LinkedIn post, Instagram carousel, Facebook post and newsletter in your voice,
              and checks them against the publicity rules. You press approve. Then you go back to billing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/login">Get started</ButtonLink>
              <ButtonLink href="/try" variant="secondary">
                Try one free draft
              </ButtonLink>
            </div>
            <p className="mt-4 max-w-md text-sm text-muted">
              The free draft is one LinkedIn post. No card, no meeting, and no follow-up unless you tick the box.
            </p>
          </div>
          <PokeJunior />
        </div>

        <ol className="mt-20 grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="bg-bg p-5">
              <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 font-serif text-xl text-ink">{title}</p>
              <p className="mt-1 text-[15px] text-ink-2">{text}</p>
            </li>
          ))}
        </ol>

        <section aria-labelledby="will-not-heading" className="mt-24">
          <p className="label mb-3">The small print, in plain English</p>
          <h2 id="will-not-heading" className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
            Things Junior will not do
          </h2>
          <p className="mt-3 max-w-xl text-[17px] text-ink-2">
            We asked. It agreed. It also gave up emojis and the long dash that every AI loves, which it describes as a
            personal sacrifice.
          </p>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2">
            {WILL_NOT.map(([title, text]) => (
              <li key={title} className="bg-bg p-5">
                <p className="font-serif text-xl text-ink">
                  <span className="mr-2 font-mono text-[11px] tracking-[0.08em] text-danger uppercase">Will not</span>
                  {title}
                </p>
                <p className="mt-1 text-[15px] text-ink-2">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="questions-heading" className="mt-24 max-w-2xl">
          <p className="label mb-3">Questions Junior gets asked</p>
          <h2 id="questions-heading" className="font-serif text-4xl leading-tight text-ink">
            Fair questions
          </h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {QUESTIONS.map(([question, answer]) => (
              <div key={question} className="py-5">
                <dt className="font-serif text-xl text-ink">{question}</dt>
                <dd className="mt-1 text-[15px] text-ink-2">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-24 flex flex-col items-start gap-4 rounded-[4px] border border-line bg-surface p-8">
          <h2 className="font-serif text-3xl leading-tight text-ink">Still unsure? Give Junior one judgment.</h2>
          <p className="max-w-xl text-[17px] text-ink-2">
            It sends back one LinkedIn post with its homework checked. If you hate it, you have lost a few minutes and
            gained a story for the next partners&apos; lunch.
          </p>
          <ButtonLink href="/try">Try one free draft</ButtonLink>
        </section>
      </main>

      <footer className="mx-auto flex max-w-5xl flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line px-5 py-5 text-sm text-muted">
        <span>Lawgistics. Junior drafts, you decide, and you remain responsible for what you publish.</span>
        <Link href="/privacy" className="hover:text-ink">
          Privacy
        </Link>
      </footer>
    </div>
  );
}
