// A thin full-width rule with a big serif title under it, like a printed brief.
export function SectionTitle({
  children,
  note,
  className = "",
}: {
  children: React.ReactNode;
  note?: string;
  className?: string;
}) {
  return (
    <div className={`border-t border-current pt-4 ${className}`}>
      <h2 className="serif" style={{ fontSize: "clamp(2.75rem, 5.5vw, 5.5rem)" }}>
        {children}
      </h2>
      {note && <p className="mt-4 max-w-xl text-base sm:text-lg">{note}</p>}
    </div>
  );
}
