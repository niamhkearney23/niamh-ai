"use client";

import { useCallback, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";

export function useTilt<T extends HTMLElement = HTMLElement>(maxDeg = 6) {
  const [style, setStyle] = useState<CSSProperties>({});

  const onMouseMove = useCallback(
    (e: MouseEvent<T>) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setStyle({
        transform: `perspective(700px) rotateX(${(-y * maxDeg).toFixed(2)}deg) rotateY(${(x * maxDeg).toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,
        transition: "transform 80ms linear, box-shadow 150ms ease",
      });
    },
    [maxDeg]
  );

  const onMouseLeave = useCallback(() => {
    setStyle({
      transform: "perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 350ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 200ms ease",
    });
  }, []);

  return { style, onMouseMove, onMouseLeave };
}
