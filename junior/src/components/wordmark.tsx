import Link from "next/link";

/** The lowercase wordmark with its lime underline, as on the home page. */
export function Wordmark({ href = "/", tone = "ink", className = "" }: { href?: string; tone?: "ink" | "white"; className?: string }) {
  return (
    <Link href={href} className={`inline-flex items-baseline gap-2.5 self-start whitespace-nowrap ${tone === "white" ? "text-white" : "text-ink"} ${className}`}>
      <span className="wordmark">junior</span>
      <span className={`text-[13px] ${tone === "white" ? "text-white/70" : "text-muted"}`}>by Lawgistics</span>
    </Link>
  );
}
