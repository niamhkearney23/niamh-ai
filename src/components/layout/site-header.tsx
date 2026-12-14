"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Wordmark } from "@/components/brand/wordmark";

const links = [
  { href: "/#guides", label: "Guides" },
  { href: "/#work-with-me", label: "Work" },
  { href: "/#about", label: "About" },
];

export function SiteHeader() {
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, opacity: 0 });

  function handleEnter(e: React.MouseEvent<HTMLAnchorElement>) {
    const nav = navRef.current;
    if (!nav) return;
    const navRect = nav.getBoundingClientRect();
    const rect = e.currentTarget.getBoundingClientRect();
    setPill({ left: rect.left - navRect.left - 10, width: rect.width + 20, opacity: 1 });
  }

  function handleLeave() {
    setPill((p) => ({ ...p, opacity: 0 }));
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" aria-label="N1AMH AI home">
          <Wordmark />
        </Link>
        <nav
          ref={navRef}
          onMouseLeave={handleLeave}
          className="relative flex items-center gap-6"
        >
          <span
            aria-hidden
            className="absolute top-1/2 h-8 -translate-y-1/2 rounded-full bg-[var(--color-bg-subtle)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ left: pill.left, width: pill.width, opacity: pill.opacity }}
          />
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onMouseEnter={handleEnter}
              className="relative text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
