"use client";

import { useEffect, useRef, useState } from "react";
import { demos } from "@/lib/demos";
import { SectionTitle } from "@/components/ui/section-title";

export function Demos() {
  const [active, setActive] = useState(1);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Only the front clip plays, and only while the section is on screen.
  // Reduced motion and data saver keep the stills. Nothing downloads until a
  // clip first plays (preload="none").
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    const allowed =
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !connection?.saveData;
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (allowed && inView && i === active) video.play().catch(() => {});
      else video.pause();
    });
  }, [active, inView]);

  const go = (dir: 1 | -1) =>
    setActive((a) => Math.min(demos.length - 1, Math.max(0, a + dir)));

  const current = demos[active];

  return (
    <section
      id="demos"
      ref={sectionRef}
      className="scroll-mt-16 overflow-hidden px-5 py-20 sm:px-8 md:py-28"
    >
      <SectionTitle note="Not client work. Three small, working examples of what I can make for you: a dashboard, an automation and a website. The businesses, people and numbers are made up. Open one and click around.">
        Things I&apos;ve built with AI
      </SectionTitle>

      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Concept demos"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="relative mt-14 outline-none [perspective:1600px]"
        style={{ height: "calc(min(78vw, 680px) * 0.5625 + 3rem)" }}
      >
        {demos.map((demo, i) => {
          const offset = i - active;
          return (
            <button
              key={demo.slug}
              type="button"
              aria-label={i === active ? `Open the ${demo.title} demo` : `Show ${demo.title}`}
              onClick={() =>
                i === active ? window.open(demo.href, "_blank", "noopener") : setActive(i)
              }
              className="absolute left-1/2 top-1/2 aspect-video w-[78vw] max-w-[680px] overflow-hidden bg-[#efefec] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translate(-50%, -50%) translateX(${offset * 74}%) translateZ(${
                  -Math.abs(offset) * 260
                }px) rotateY(${offset * 38}deg)`,
                zIndex: 10 - Math.abs(offset),
                opacity: Math.abs(offset) > 1 ? 0 : 1,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={demo.preview.poster}
                alt=""
                loading="lazy"
                decoding="async"
                width={960}
                height={540}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <video
                ref={(el) => {
                  videoRefs.current[i] = el;
                }}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                tabIndex={-1}
                className="relative h-full w-full object-cover"
              >
                <source src={demo.preview.webm} type="video/webm" />
                <source src={demo.preview.mp4} type="video/mp4" />
              </video>
              <span className="absolute left-3 top-3 bg-ink px-2 py-1 text-[11px] font-medium text-paper">
                Concept demo
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="wide text-2xl text-tomato md:text-[1.9vw]">{current.kind}</p>
          <p className="mt-3 text-sm" aria-live="polite">
            {active + 1} / {demos.length}
          </p>
        </div>
        <div className="md:col-span-8">
          <h3 className="serif" style={{ fontSize: "clamp(2.25rem, 3.6vw, 4rem)" }}>
            {current.title}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg sm:leading-relaxed">
            {current.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <a
              href={current.href}
              target="_blank"
              rel="noreferrer"
              className="underline-grow font-medium"
            >
              Try it live <span className="link-arrow">→</span>
            </a>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={active === 0}
                aria-label="Previous demo"
                className="h-11 w-11 border border-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={active === demos.length - 1}
                aria-label="Next demo"
                className="h-11 w-11 border border-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
