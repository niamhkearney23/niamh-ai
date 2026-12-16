import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckRow, MiniCard, Sheet, Stamp } from "@/components/landing";
import { Mascot } from "@/components/mascot";
import { ThemeToggle } from "@/components/theme-toggle";
import { ButtonLink } from "@/components/ui";
import { getUser } from "@/lib/dal";

const STEPS = [
  ["Paste", "A judgment, your notes, or the voice note you recorded in the car."],
  ["Ask Junior", "One button. Four drafts, in your voice, in about a minute."],
  ["Review", "Every draft is checked against the publicity rules. Anything flagged gets fixed or ticked off before you can approve."],
  ["Approve", "Pick a time. Nothing goes out without you, and the log keeps who approved it and when."],
];

export default async function Home() {
  if (await getUser()) redirect("/draft");

  return (
    <div className="min-h-dvh overflow-x-clip">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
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

      <main className="mx-auto max-w-6xl px-5 pb-24">
        {/* Hero: the headline, and the product as a picture */}
        <section className="grid items-center gap-14 pt-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:pt-16">
          <div>
            <p className="label mb-5">Marketing for lawyers in Malaysia and Singapore</p>
            <h1 className="font-serif text-[2.6rem] leading-[1.04] text-ink sm:text-5xl lg:text-[3.6rem]">
              <span className="block text-balance">You read the judgment.</span>
              <span className="block text-balance">
                <em className="text-accent">Junior</em> writes the post.
              </span>
              <span className="block text-balance">You sign off.</span>
            </h1>
            <p className="mt-7 max-w-lg text-lg text-ink-2">
              LinkedIn, Instagram, Facebook and your newsletter, drafted in your voice and checked against the publicity
              rules before you see them. Nothing goes out until you say so.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/login">Get started</ButtonLink>
              <ButtonLink href="/try" variant="secondary">
                Try one free draft
              </ButtonLink>
            </div>
          </div>

          <div className="relative pr-2 pb-2 md:pr-4">
            <Sheet tilt="md:rotate-[1.4deg]">
              <span className="label">LinkedIn · sample draft</span>
              <p className="mt-4 font-serif text-[21px] leading-snug text-ink">Probation does not mean no protection.</p>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-2">
                <p>
                  In a recent decision, the court found the employer had no written assessment and never gave the employee a
                  chance to respond.
                </p>
                <p>
                  We are{" "}
                  <span className="text-ink underline decoration-danger decoration-wavy decoration-1 underline-offset-4">
                    the leading employment law firm
                  </span>{" "}
                  in the region, so we see this often.
                </p>
                <p>This is general information only and not legal advice.</p>
              </div>
              <ul className="mt-4 divide-y divide-line border-t border-line">
                <CheckRow
                  pass={false}
                  title="No “best”, “leading” or “specialist” claims"
                  note="“Leading” is a claim the publicity rules do not allow. Fix it, or tick it off."
                />
                <CheckRow pass title="Facts match the source" />
                <CheckRow pass title="General information line" />
              </ul>
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-4">
                <span className="rounded-[3px] border border-line px-3 py-1.5 text-sm text-muted">Approve</span>
                <span className="text-[13px] text-muted">1 check still open</span>
              </div>
            </Sheet>
            <Stamp tone="danger" className="absolute top-4 -right-1 bg-surface/80 sm:right-0">
              Not yet
            </Stamp>
            <div className="mt-9 flex items-end gap-3">
              <Mascot mood="thinking" size={52} className="shrink-0" />
              <p className="relative rounded-[4px] border border-line bg-surface px-3.5 py-2.5 text-[14px] leading-snug text-ink after:absolute after:top-1/2 after:-left-[7px] after:h-3 after:w-3 after:-translate-y-1/2 after:rotate-45 after:border-b after:border-l after:border-line after:bg-surface after:content-['']">
                I did not write that bit. You did. I just noticed.
              </p>
            </div>
          </div>
        </section>

        {/* One judgment, four drafts */}
        <section aria-labelledby="four-heading" className="mt-28">
          <p className="label mb-3">What comes back</p>
          <h2 id="four-heading" className="max-w-2xl font-serif text-4xl leading-[1.08] text-ink sm:text-5xl">
            One judgment. <em className="text-accent">Four</em> drafts.
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Sheet tilt="lg:-rotate-[1.2deg]">
              <span className="label">LinkedIn</span>
              <p className="mt-3 font-serif text-lg leading-snug text-ink">Probation does not mean no protection.</p>
              <p className="mt-2 line-clamp-4 text-[14px] leading-relaxed text-ink-2">
                Employers often assume a probationer can be let go without a reason. The court did not agree, and the reasons
                it gave are worth a read before your next confirmation letter.
              </p>
            </Sheet>
            <Sheet tilt="lg:rotate-[0.9deg]">
              <span className="label">Instagram carousel</span>
              <div className="mt-3 flex">
                <MiniCard dark heading="Not a free pass" className="z-10" />
                <MiniCard heading="What the court found" className="z-20 -ml-3 rotate-[3deg]" />
                <MiniCard heading="What to do instead" accent className="z-30 -ml-3 rotate-[6deg]" />
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-ink-2">Four to six cards in your own brand colours, plus a caption.</p>
            </Sheet>
            <Sheet tilt="lg:-rotate-[0.8deg]">
              <span className="label">Facebook</span>
              <p className="mt-3 line-clamp-6 text-[14px] leading-relaxed text-ink-2">
                A quick one for anyone who has hired someone on probation. The court looked at what the employer did, not what
                the contract said, and the difference mattered.
              </p>
            </Sheet>
            <Sheet tilt="lg:rotate-[1.3deg]">
              <span className="label">Newsletter</span>
              <p className="mt-3 text-[13px] text-muted">
                Subject: <span className="text-ink">Probation reviews, in plain English</span>
              </p>
              <p className="mt-2 line-clamp-5 text-[14px] leading-relaxed text-ink-2">
                Three short sections and a closing note on what it means in practice, sent to the people who asked to hear
                from you.
              </p>
            </Sheet>
          </div>
        </section>

        {/* How it works: typographic, not cards */}
        <section aria-labelledby="how-heading" className="mt-28 grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="label mb-3">How it works</p>
            <h2 id="how-heading" className="font-serif text-4xl leading-[1.08] text-ink sm:text-5xl">
              Four steps. You only <em className="text-accent">decide</em> at the end.
            </h2>
            <Mascot mood="happy" size={92} className="mt-10 hidden md:block" />
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 py-6">
                <span className="font-serif text-5xl leading-none text-accent italic">{i + 1}</span>
                <div>
                  <p className="font-serif text-2xl text-ink">{title}</p>
                  <p className="mt-1 text-[16px] text-ink-2">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Close */}
        <section className="relative mt-28 rounded-[4px] border border-line-strong bg-surface px-6 py-12 sm:px-12 sm:py-16">
          <Stamp className="mb-7 bg-surface/70 sm:absolute sm:top-8 sm:right-10 sm:mb-0">Approved by you</Stamp>
          <Mascot mood="happy" size={120} className="absolute right-10 bottom-8 hidden lg:block" />
          <h2 className="max-w-2xl font-serif text-4xl leading-[1.05] text-ink sm:text-6xl">
            Send Junior one judgment. <em className="text-accent">Keep the post.</em>
          </h2>
          <p className="mt-5 max-w-lg text-lg text-ink-2">
            You get one LinkedIn draft back, checked, free. No card, no meeting, and no follow-up unless you tick the box.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/try">Try one free draft</ButtonLink>
            <ButtonLink href="/login" variant="secondary">
              Get started
            </ButtonLink>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line py-5 text-sm text-muted">
          <span>Lawgistics. Junior drafts and you decide. You remain responsible for what you publish.</span>
          <Link href="/privacy" className="hover:text-ink">
            Privacy
          </Link>
        </div>
      </footer>
    </div>
  );
}
