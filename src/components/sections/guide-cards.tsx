"use client";

import { useEffect, useState } from "react";
import { guides } from "@/lib/guides";
import { GuideCard } from "@/components/sections/guide-card";

function GuideCardSkeleton() {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-6">
      <div>
        <div className="skeleton h-3 w-20 rounded" />
        <div className="skeleton mt-4 h-5 w-3/4 rounded" />
        <div className="skeleton mt-3 h-4 w-full rounded" />
        <div className="skeleton mt-2 h-4 w-5/6 rounded" />
      </div>
      <div className="mt-6 flex items-center justify-between">
        <div className="skeleton h-6 w-24 rounded-full" />
        <div className="skeleton h-4 w-20 rounded" />
      </div>
    </div>
  );
}

export function GuideCards() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setLoaded(true), reduced ? 0 : 500);
    return () => window.clearTimeout(t);
  }, []);

  if (!loaded) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {guides.map((g) => (
          <GuideCardSkeleton key={g.slug} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {guides.map((guide, i) => (
        <div key={guide.slug} className="fade-in-card">
          <GuideCard guide={guide} index={i} />
        </div>
      ))}
    </div>
  );
}
