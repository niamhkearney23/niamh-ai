"use client";

import { useState } from "react";
import { Mascot, type Mood } from "@/components/mascot";

// Junior's lines, in order. No emojis, no dashes, British spelling, and nothing
// a lawyer's publicity rules would object to.
const QUIPS = [
  "Hello. I am Junior. Please do not ask me to attend court.",
  "I read all forty pages. You are welcome.",
  "I put a placeholder where the date should be. I am not going to guess.",
  "I did not call you the leading anything. Nobody here wants that letter.",
  "I removed the client's name before I started. You did not even ask.",
  "Press approve. I will wait. I am very good at waiting.",
  "Yes, I know it is only a LinkedIn post. I checked it like it was a judgment.",
  "Please stop poking me. Actually, carry on.",
];

/** The mascot, with a speech bubble. Poke it for the next line. */
export function PokeJunior() {
  const [pokes, setPokes] = useState(0);
  const mood: Mood = pokes === 0 ? "idle" : pokes % 2 === 1 ? "happy" : "thinking";

  return (
    <div className="flex flex-col items-center gap-5 justify-self-center">
      <p
        role="status"
        aria-live="polite"
        className="relative max-w-[17rem] rounded-[4px] border border-line bg-surface px-4 py-3 text-center text-[15px] leading-snug text-ink after:absolute after:-bottom-[7px] after:left-1/2 after:h-3 after:w-3 after:-translate-x-1/2 after:rotate-45 after:border-r after:border-b after:border-line after:bg-surface after:content-['']"
      >
        {QUIPS[pokes % QUIPS.length]}
      </p>
      <button
        type="button"
        onClick={() => setPokes((n) => n + 1)}
        aria-label="Poke Junior for another line"
        className="cursor-pointer rounded-[4px] p-1 transition-transform active:scale-95"
      >
        <Mascot mood={mood} size={170} />
      </button>
      <span className="label" aria-hidden="true">
        Go on, poke it
      </span>
    </div>
  );
}
