import type { Guide } from "@/lib/guides";

export function GuideMetadata({ guide }: { guide: Guide }) {
  const items: { label: string; value: string }[] = [
    { label: "Time", value: guide.time },
    ...(guide.setupTime ? [{ label: "Setup", value: guide.setupTime }] : []),
    { label: "Difficulty", value: guide.difficulty.toLowerCase() },
    { label: "You'll need", value: guide.tools.join(", ") },
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="wide text-xs text-tomato">{item.label}</dt>
          <dd className="mt-2 text-base first-letter:uppercase">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
