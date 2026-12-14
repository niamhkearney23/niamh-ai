"use client";

import { useEffect, useRef, useState } from "react";

export function Reveal({
  children,
  className = "",
  variant = "fade",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "fade" | "pop";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Must start hidden to match the server-rendered markup, then flip
      // visible right after mount — can't decide this during render.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hidden = variant === "pop" ? "opacity-0 scale-50" : "opacity-0 translate-y-3";
  const shown = "opacity-100 scale-100 translate-y-0";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-500 ease-out ${visible ? shown : hidden} ${className}`}
    >
      {children}
    </div>
  );
}
