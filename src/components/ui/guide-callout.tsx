import type { CalloutKind } from "@/lib/guides";

const kindMeta: Record<CalloutKind, { label: string; color: string }> = {
  why: { label: "Why this works", color: "text-clay" },
  do: { label: "Do this", color: "text-ink" },
  dont: { label: "Don't do this", color: "text-tomato" },
  note: { label: "Niamh's note", color: "text-clay" },
  warning: { label: "Watch out", color: "text-tomato" },
  "try-next": { label: "Try this next", color: "text-ink" },
};

export function GuideCallout({
  kind,
  heading,
  body,
}: {
  kind: CalloutKind;
  heading?: string;
  body: string;
}) {
  const meta = kindMeta[kind];
  return (
    <div className="border-t border-ink pt-4">
      <p className={`wide text-sm ${meta.color}`}>{heading ?? meta.label}</p>
      <p className="mt-3 text-lg leading-relaxed">{body}</p>
    </div>
  );
}
