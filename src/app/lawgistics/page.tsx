import type { Metadata } from "next";
import {
  clerkshipWindows,
  lawgistics,
  lawYears,
  malaysiaPoints,
} from "@/lib/lawgistics";
import { SectionHeading } from "@/components/ui/section-heading";
import { LawgisticsSignup } from "@/components/sections/lawgistics-signup";

export const metadata: Metadata = {
  title: lawgistics.name,
  description: lawgistics.description,
  alternates: { canonical: "/lawgistics" },
  openGraph: {
    title: `${lawgistics.name}: ${lawgistics.tagline}`,
    description: lawgistics.description,
    url: "/lawgistics",
  },
};

const malaysiaMailto = `mailto:${lawgistics.contactEmail}?subject=${encodeURIComponent(
  "Lawgistics: experience in Malaysia",
)}`;

export default function LawgisticsPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-medium text-[var(--color-muted)]">{lawgistics.name}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Law school teaches you the law.{" "}
            <span className="text-[var(--color-accent)]">Nobody teaches you the rest.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--color-muted)]">
            When do clerkships open? What should you be doing in first year? Unless you know
            someone, no one tells you. So we do.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#reminders"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              Get clerkship reminders
            </a>
            <a
              href="#roadmap"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]/30 hover:bg-[var(--color-bg-subtle)]"
            >
              See what to do each year
            </a>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              title: "We remind you",
              body: "When clerkship applications open, before they close. No more finding out from a group chat a week too late.",
            },
            {
              title: "We tell you what to do",
              body: "A plain checklist for each year of your degree, first year to fifth.",
            },
            {
              title: "We get you experience",
              body: "Placements in Malaysia over your uni break, so you have real legal work on your CV.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-6"
            >
              <h2 className="text-lg font-semibold tracking-tight">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Year by year */}
      <section id="roadmap" className="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            kicker="Year by year"
            title="What to do,"
            accentWord="and when."
            description="Written for a five-year degree. In a four-year degree, move everything up a year: clerkships happen in your second-last year."
          />
          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {lawYears.map((y) => (
              <li
                key={y.year}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-6"
              >
                <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--color-accent)]">
                  {y.year}
                </p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight">{y.focus}</h3>
                <ul className="mt-4 space-y-2.5">
                  {y.todo.map((t) => (
                    <li key={t} className="flex gap-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Clerkships */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            kicker="Clerkships"
            title="The dates no one"
            accentWord="tells you."
            description="Roughly when each round happens. Exact dates change by state and by firm, which is why we send reminders."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {clerkshipWindows.map((w) => (
              <div
                key={w.name}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-6"
              >
                <h3 className="text-lg font-semibold tracking-tight">{w.name}</h3>
                <p className="mt-1 text-xs font-medium text-[var(--color-accent)]">{w.when}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{w.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Malaysia */}
      <section id="malaysia" className="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              kicker="Experience in Malaysia"
              title="Experience you can"
              accentWord="actually get."
              description="Most clerkship applications ask for legal experience, and most legal jobs ask for a clerkship. We help you get around that with a placement in Malaysia."
            />
            <a
              href={malaysiaMailto}
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              Ask about Malaysia →
            </a>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {malaysiaPoints.map((p) => (
              <div
                key={p.title}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-6"
              >
                <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reminders */}
      <section
        id="reminders"
        className="scroll-mt-20 border-t border-[var(--color-border)] px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-xl text-center">
          <p className="text-2xl font-bold tracking-tight sm:text-3xl">Don&apos;t miss the next round.</p>
          <p className="mt-3 text-base text-[var(--color-muted)]">
            We&apos;ll email you when clerkship applications are about to open, and what you should
            be doing that semester.
          </p>
          <LawgisticsSignup />
          <p className="mt-4 text-xs text-[var(--color-muted)]">
            General guidance, not legal or career advice. Always check the firm&apos;s own dates.
          </p>
        </div>
      </section>
    </>
  );
}
