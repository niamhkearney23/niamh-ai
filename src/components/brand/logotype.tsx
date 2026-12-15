// Two-line mixed-font logotype: a heavy didone "N1AMH" (with a wide-sans "1")
// over a wide-sans "AI.". Sized by the parent's font-size.
export function Logotype({ className = "" }: { className?: string }) {
  return (
    <span aria-label="N1AMH AI" role="img" className={`inline-block whitespace-nowrap ${className}`}>
      <span aria-hidden className="didone block">
        N<span className="wide text-[0.86em]">1</span>AMH
      </span>
      <span aria-hidden className="wide block text-[0.92em]">
        AI.
      </span>
    </span>
  );
}
