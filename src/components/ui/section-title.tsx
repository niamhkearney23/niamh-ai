import { TypeText } from "@/components/ui/type-text";

// A thin full-width rule with a big serif title under it that types itself out
// as it scrolls into view.
export function SectionTitle({
  children,
  note,
  className = "",
}: {
  children: string;
  note?: string;
  className?: string;
}) {
  return (
    <div className={`border-t border-current pt-4 ${className}`}>
      <h2 className="serif" style={{ fontSize: "clamp(2.75rem, 5.5vw, 5.5rem)" }}>
        <TypeText text={children} speed={45} />
      </h2>
      {note && <p className="mt-4 max-w-xl text-base sm:text-lg">{note}</p>}
    </div>
  );
}
