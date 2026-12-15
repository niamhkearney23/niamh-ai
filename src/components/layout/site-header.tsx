"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { nav } from "@/lib/site";

// White text with mix-blend-difference, so the nav reads black on white,
// blue-violet on lime and cyan on red without any per-section logic.
export function SiteHeader() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState({ left: 0, width: 0, opacity: 0 });

  function handleEnter(e: React.MouseEvent<HTMLAnchorElement>) {
    const row = rowRef.current;
    if (!row) return;
    const rowRect = row.getBoundingClientRect();
    const rect = e.currentTarget.getBoundingClientRect();
    setBar({ left: rect.left - rowRect.left, width: rect.width, opacity: 1 });
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 text-white mix-blend-difference">
      <div
        ref={rowRef}
        onMouseLeave={() => setBar((b) => ({ ...b, opacity: 0 }))}
        className="relative grid grid-cols-4 items-baseline px-5 py-5 text-sm sm:px-8 sm:text-base"
      >
        <Link href="/" aria-label="N1AMH AI home" className="font-medium">
          N1AMH AI
          <span aria-hidden className="caret" />
        </Link>
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onMouseEnter={handleEnter}
            className="justify-self-start"
          >
            {item.label}
          </Link>
        ))}
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-4 h-px bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ left: bar.left, width: bar.width, opacity: bar.opacity }}
        />
      </div>
    </header>
  );
}
