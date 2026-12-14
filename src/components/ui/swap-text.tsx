"use client";

import { useEffect, useState } from "react";

export function SwapText({ value, className = "" }: { value: string; className?: string }) {
  const [display, setDisplay] = useState(value);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (value === display) return;
    // Reacting to a prop change with a timed crossfade, not deriving
    // render-time state — the timeout is the actual point of the effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFading(true);
    const t = window.setTimeout(() => {
      setDisplay(value);
      setFading(false);
    }, 120);
    return () => window.clearTimeout(t);
  }, [value, display]);

  return (
    <span
      className={`inline-block transition-all duration-150 ${
        fading ? "-translate-y-1 opacity-0" : "translate-y-0 opacity-100"
      } ${className}`}
    >
      {display}
    </span>
  );
}
