export type Mood = "idle" | "thinking" | "happy";

const BARS = [18, 38, 56, 30, 14];

/** Junior's mark: the voice note from the home page. The bars move while Junior works and become a tick when it is done. */
export function JuniorMark({ mood = "idle", size = 72, className = "" }: { mood?: Mood; size?: number; className?: string }) {
  const label = mood === "thinking" ? "Junior is working" : mood === "happy" ? "Done" : "Junior";
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={label} className={className}>
      <rect width="100" height="100" rx="26" fill={mood === "happy" ? "#BAF568" : "#103D30"} />
      {mood === "happy" ? (
        <path d="M30 52 44 66 71 36" fill="none" stroke="#103D30" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <g fill="#BAF568">
          {BARS.map((h, i) => (
            <rect
              key={i}
              x={20 + i * 13}
              y={50 - h / 2}
              width="8"
              height={h}
              rx="4"
              className={mood === "thinking" ? "junior-bar" : undefined}
              style={mood === "thinking" ? { animationDelay: `${i * 0.12}s` } : undefined}
            />
          ))}
        </g>
      )}
    </svg>
  );
}

/** The mark with a short status line beside it. */
export function JuniorMessage({
  mood = "idle",
  title,
  children,
  size = 56,
}: {
  mood?: Mood;
  title: string;
  children?: React.ReactNode;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-4" role="status">
      <JuniorMark mood={mood} size={size} className="shrink-0" />
      <div>
        <p className="font-display text-xl leading-snug text-ink">{title}</p>
        {children ? <div className="mt-1 text-sm text-muted">{children}</div> : null}
      </div>
    </div>
  );
}
