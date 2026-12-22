"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/draft", label: "Draft", icon: "M4 20h4L19 9l-4-4L4 16v4ZM13 7l4 4" },
  { href: "/queue", label: "Queue", icon: "M4 6h16M4 12h16M4 18h10" },
  { href: "/calendar", label: "Calendar", icon: "M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7ZM4 10h16M8 3v4M16 3v4" },
  { href: "/results", label: "Results", icon: "M5 20v-7M12 20V4M19 20v-11" },
  { href: "/settings", label: "Settings", icon: "M4 8h9M17 8h3M4 16h3M11 16h9M15 6v4M9 14v4" },
];

/** The side menu on a computer, or the tab bar along the bottom of a phone. */
export function NavLinks({ placement }: { placement: "side" | "bottom" }) {
  const pathname = usePathname();
  const side = placement === "side";
  return (
    <nav aria-label="Main" className={side ? "flex flex-col gap-1" : "grid grid-cols-5"}>
      {LINKS.map(({ href, label, icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`) || (href === "/queue" && pathname.startsWith("/briefs"));
        const look = side
          ? `gap-3 rounded-full px-4 py-2.5 text-[15px] ${active ? "bg-lime font-medium text-[#121815]" : "text-white/80 hover:bg-white/10 hover:text-white"}`
          : `min-h-14 flex-col justify-center gap-1 text-xs ${active ? "font-medium text-lime" : "text-white/75"}`;
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex items-center transition-colors ${look}`}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={icon} />
            </svg>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
