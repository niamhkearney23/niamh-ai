"use client";

import { useEffect, useState } from "react";
import { guides } from "@/lib/guides";
import { GuideRow, GuideRowSkeleton } from "@/components/sections/guide-row";
import { SectionTitle } from "@/components/ui/section-title";

export function GuidesSection() {
  const [loaded, setLoaded] = useState(false);

  // A brief shimmer before the list reveals — purely an entrance effect.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setLoaded(true), reduced ? 0 : 500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section id="guides" className="scroll-mt-16 px-5 py-20 sm:px-8 md:py-28">
      <SectionTitle note="Bite-sized and tested. Every one of these has actually been used, not just written about.">
        Recent free guides
      </SectionTitle>

      <div className="mt-12 border-b border-ink">
        {loaded
          ? guides.map((guide, i) => (
              <div key={guide.slug} className="fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <GuideRow guide={guide} />
              </div>
            ))
          : guides.map((g) => <GuideRowSkeleton key={g.slug} />)}
      </div>
    </section>
  );
}
