"use client";

import { useLayoutEffect, useRef, useState } from "react";

type Phase = "static" | "idle" | "asked" | "typing" | "replied";

function Label({ children, align = "left" }: { children: string; align?: "left" | "right" }) {
  return (
    <p className={`wide mb-2 text-[11px] ${align === "right" ? "text-right" : ""}`}>{children}</p>
  );
}

// A question, a typing indicator, then the answer — played once when it scrolls
// into view. The server renders the finished exchange, and reduced motion keeps it.
export function ChatExchange({
  question,
  children,
}: {
  question: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("static");

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Hide before the first paint; the server markup has to show the full exchange.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPhase("idle");

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setPhase("asked");
        timers.push(window.setTimeout(() => setPhase("typing"), 500));
        timers.push(window.setTimeout(() => setPhase("replied"), 1800));
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const showQuestion = phase !== "idle";
  const showTyping = phase === "typing";
  const showReply = phase === "static" || phase === "replied";

  return (
    <div ref={ref} className="flex min-h-[22rem] flex-col gap-6">
      <div
        className={`self-end transition-opacity duration-300 ${showQuestion ? "fade-in-up" : "opacity-0"}`}
      >
        <Label align="right">You</Label>
        <p className="rounded-[1.4rem] rounded-br-md bg-ink px-5 py-3 text-lg text-paper">
          {question}
        </p>
      </div>

      {showTyping && (
        <div className="fade-in-up self-start">
          <Label>N1AMH</Label>
          <div
            role="status"
            aria-label="Niamh is typing"
            className="rounded-[1.4rem] rounded-bl-md bg-acid px-5 py-4"
          >
            <span className="typing-dots">
              <span />
              <span />
              <span />
            </span>
          </div>
        </div>
      )}

      {showReply ? (
        <div className={`self-start ${phase === "replied" ? "fade-in-up" : ""}`}>
          <Label>N1AMH</Label>
          <div className="rounded-[1.4rem] rounded-bl-md bg-acid px-6 py-5">{children}</div>
        </div>
      ) : (
        // Keep the reply readable for screen readers while it's "typing".
        <div className="sr-only">{children}</div>
      )}
    </div>
  );
}
