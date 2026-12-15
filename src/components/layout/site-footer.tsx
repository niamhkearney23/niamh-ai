import Link from "next/link";
import { nav, site, socials } from "@/lib/site";

// "N1AMH" spread across the footer, alternating fonts and heights.
const letters = [
  { char: "N", font: "wide", lift: "-translate-y-[45%]" },
  { char: "1", font: "didone", lift: "translate-y-0" },
  { char: "A", font: "didone", lift: "-translate-y-[20%]" },
  { char: "M", font: "wide", lift: "translate-y-[5%]" },
  { char: "H", font: "didone", lift: "-translate-y-[55%]" },
];

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="border-b border-ink pb-2">{title}</p>
      <div className="mt-3 flex flex-col gap-1.5">{children}</div>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink bg-acid px-5 pt-14 text-ink sm:px-8">
      <div className="grid gap-10 text-base sm:grid-cols-3 sm:gap-8 md:ml-[14%]">
        <Column title="Menu">
          <Link href="/" className="underline-grow self-start">
            Home
          </Link>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="underline-grow self-start">
              {item.label}
            </Link>
          ))}
        </Column>
        <Column title="Social">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="underline-grow self-start"
            >
              {s.label}
            </a>
          ))}
        </Column>
        <Column title="Contact">
          <a href={`mailto:${site.email}`} className="underline-grow self-start">
            {site.email}
          </a>
          <a
            href={site.fiverrUrl}
            target="_blank"
            rel="noreferrer"
            className="underline-grow self-start"
          >
            Hire me on Fiverr
          </a>
        </Column>
      </div>

      <div
        aria-hidden
        className="mt-24 flex items-end justify-between text-[18vw] leading-none text-tomato sm:mt-32 sm:text-[14vw]"
      >
        {letters.map((l) => (
          <span key={l.char} className={`${l.font} ${l.lift}`}>
            {l.char}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-1 py-6 text-sm sm:grid sm:grid-cols-3">
        <p>© {year} Niamh.</p>
        <p>Made with too many tabs open.</p>
        <p className="sm:text-right">All rights reserved.</p>
      </div>
    </footer>
  );
}
