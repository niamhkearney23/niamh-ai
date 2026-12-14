import { GuideCards } from "@/components/sections/guide-cards";
import { SectionHeading } from "@/components/ui/section-heading";

export function GuidesSection() {
  return (
    <section id="guides" className="border-b border-[var(--color-border)] px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          kicker="Bite-sized and tested"
          title="Recent"
          accentWord="free"
          suffix="guides"
          description="Grab whatever looks fun. Every one of these has actually been used, not just written about."
        />

        <div className="mt-10">
          <GuideCards />
        </div>
      </div>
    </section>
  );
}
