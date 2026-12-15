"use client";

import { useLayoutEffect, useRef, useState } from "react";

type Props = {
  text: string;
  /** "load" types right away; "view" waits until it scrolls into view. */
  trigger?: "load" | "view";
  /** ms before the first character. */
  delay?: number;
  /** ms per character (with a little jitter so it feels typed). */
  speed?: number;
  /** "always" keeps a blinking caret after the text; "typing" only while it types. */
  caret?: "always" | "typing" | "none";
  className?: string;
};

// Types text out like a prompt being written. The server renders the full text,
// so it's there without JavaScript; an invisible copy holds the space so nothing
// shifts; screen readers get the whole sentence at once; and under reduced
// motion it simply shows.
export function TypeText({
  text,
  trigger = "view",
  delay = 0,
  speed = 40,
  caret = "typing",
  className = "",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  // null = not taken over (show everything); a number = characters typed so far.
  const [count, setCount] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Hide before the first paint; the server markup has to show the full text.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCount(0);

    let timer: number | undefined;
    let observer: IntersectionObserver | undefined;

    const start = () => {
      let i = 0;
      const tick = () => {
        i += 1;
        setCount(i);
        if (i < text.length) timer = window.setTimeout(tick, speed + Math.random() * speed * 0.6);
      };
      timer = window.setTimeout(tick, delay);
    };

    const el = ref.current;
    if (trigger === "view" && el) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            observer?.disconnect();
            start();
          }
        },
        { threshold: 0.6 }
      );
      observer.observe(el);
    } else {
      start();
    }

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [text, trigger, delay, speed]);

  // Not animating (server render, no JavaScript, reduced motion): plain text.
  if (count === null) {
    return (
      <span ref={ref} className={`relative inline-block ${className}`}>
        {text}
        {caret === "always" && <span aria-hidden className="caret" />}
      </span>
    );
  }

  const typing = count < text.length;
  const showCaret = caret === "always" || (caret === "typing" && typing);

  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible">
        {text}
      </span>
      <span aria-hidden className="absolute inset-0">
        {text.slice(0, count)}
        {showCaret && <span className="caret" />}
      </span>
    </span>
  );
}
