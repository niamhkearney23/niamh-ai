import type { ReactNode } from "react";

// Pieces of the landing page. Everything here is a picture of what Junior does:
// a paper brief, a flagged check, a rubber stamp. No icons from a pack, no
// stock cards. Borders, not shadows, as everywhere in Junior.

export function Stamp({ children, tone = "accent", className = "" }: { children: ReactNode; tone?: "accent" | "danger"; className?: string }) {
  const colour = tone === "danger" ? "text-danger" : "text-accent";
  return (
    <span
      className={`inline-block rotate-[-7deg] rounded-[3px] border-2 border-current px-3 py-1 font-mono text-[13px] font-medium tracking-[0.2em] uppercase outline-1 outline-offset-2 outline-current select-none ${colour} ${className}`}
    >
      {children}
    </span>
  );
}

/** A sheet of paper: a second sheet sits behind it, offset. */
export function Sheet({ children, className = "", tilt = "" }: { children: ReactNode; className?: string; tilt?: string }) {
  return (
    <div className={`relative ${tilt} ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[4px] border border-line bg-surface" />
      <div className="relative rounded-[4px] border border-line-strong bg-surface p-5">{children}</div>
    </div>
  );
}

const iconProps = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", className: "mt-0.5 shrink-0" } as const;

export function Tick() {
  return (
    <svg {...iconProps} stroke="currentColor" className={`${iconProps.className} text-accent`} aria-label="Passed" role="img">
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

export function Cross() {
  return (
    <svg {...iconProps} stroke="currentColor" className={`${iconProps.className} text-danger`} aria-label="Look closely" role="img">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

export function CheckRow({ pass, title, note }: { pass: boolean; title: string; note?: string }) {
  return (
    <li className="flex gap-2.5 py-2">
      {pass ? <Tick /> : <Cross />}
      <div>
        <p className={`text-[14px] leading-snug ${pass ? "text-ink-2" : "font-medium text-ink"}`}>{title}</p>
        {note ? <p className="mt-0.5 text-[13px] leading-snug text-ink-2">{note}</p> : null}
      </div>
    </li>
  );
}

/** One Instagram card at the real output's colours, which do not change with the theme. */
export function MiniCard({ heading, dark = false, accent = false, className = "" }: { heading: string; dark?: boolean; accent?: boolean; className?: string }) {
  return (
    <div
      className={`flex aspect-[4/5] w-[5.75rem] shrink-0 flex-col justify-between rounded-[3px] border p-2 ${
        dark ? "border-[#46648F] bg-[#171B28] text-[#F1EBDE]" : "border-[#171B28] bg-[#F1EBDE] text-[#171B28]"
      } ${className}`}
    >
      <span className="font-serif text-[12px] leading-tight">{heading}</span>
      <span className={`h-1 w-6 ${accent ? "bg-[#A8C0EA]" : dark ? "bg-[#A8C0EA]" : "bg-[#46648F]"}`} />
    </div>
  );
}
