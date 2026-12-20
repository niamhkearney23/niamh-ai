"use client";

import { useEffect, useRef, useState } from "react";
import { LANDING_HTML } from "./markup";
import { PEAKS, WORDS } from "./voice-note";

// The landing page is designed as static markup driven by one script, so it is
// rendered as-is and the script below wires up the three interactive parts:
// the voice note, the two sample drafts and the review demo. Nothing here talks
// to a server; every draft on the page is a labelled sample.

const DEFAULT_LENGTH = 7.28;

function wire(root: HTMLElement, signal: AbortSignal): () => void {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => root.querySelector<T>(`#${id}`)!;
  const on = <K extends keyof HTMLElementEventMap>(el: EventTarget, type: K, fn: (e: HTMLElementEventMap[K]) => void) =>
    el.addEventListener(type, fn as EventListener, { signal });

  const au = $<HTMLAudioElement>("au");
  const wave = $("wave");
  const tx = $("tx");
  const player = $("player");
  const stage = $("stage");
  const playBtn = $("play");
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = () => matchMedia("(max-width: 960px)").matches;

  // Voice note: waveform bars and a transcript that lights up as it is spoken.
  wave.replaceChildren(
    ...PEAKS.map((v) => {
      const s = document.createElement("span");
      s.style.height = `${Math.max(10, v * 100)}%`;
      return s;
    }),
  );
  const bars = [...wave.children] as HTMLElement[];
  tx.replaceChildren();
  WORDS.forEach(([word, start], i) => {
    const w = document.createElement("span");
    w.className = "w";
    w.dataset.t = String(start);
    w.textContent = word;
    if (i) tx.append(" ");
    tx.append(w);
  });
  const ws = [...tx.querySelectorAll<HTMLElement>(".w")];

  const length = () => (Number.isFinite(au.duration) && au.duration > 0 ? au.duration : DEFAULT_LENGTH);
  const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  const paint = () => {
    const d = length();
    const t = au.currentTime || 0;
    const p = t / d;
    bars.forEach((b, i) => b.classList.toggle("on", i / bars.length < p));
    $("time").textContent = `${fmt(t)} / ${fmt(d)}`;
    wave.setAttribute("aria-valuenow", String(Math.round(p * 100)));
    ws.forEach((w) => w.classList.toggle("said", t >= Number(w.dataset.t)));
  };
  let raf = 0;
  const loop = () => {
    paint();
    raf = requestAnimationFrame(loop);
  };

  on(au, "loadedmetadata", paint);
  on(au, "play", () => {
    player.classList.add("playing");
    player.classList.remove("ended");
    tx.classList.remove("done");
    playBtn.setAttribute("aria-label", "Pause the sample voice note");
    loop();
  });
  on(au, "pause", () => {
    player.classList.remove("playing");
    cancelAnimationFrame(raf);
    paint();
    if (!au.ended) playBtn.setAttribute("aria-label", "Play the sample voice note");
  });
  on(au, "ended", () => {
    player.classList.add("ended");
    tx.classList.add("done");
    playBtn.setAttribute("aria-label", "Replay the sample voice note");
  });
  on(playBtn, "click", () => {
    if (au.paused) {
      if (au.ended || au.currentTime >= length() - 0.05) au.currentTime = 0;
      void au.play();
    } else au.pause();
  });
  const seek = (x: number) => {
    const r = wave.getBoundingClientRect();
    au.currentTime = Math.min(0.999, Math.max(0, (x - r.left) / r.width)) * length();
    player.classList.remove("ended");
    paint();
  };
  on(wave, "click", (e) => seek(e.clientX));
  on(wave, "keydown", (e) => {
    if (e.key === "ArrowRight") au.currentTime = Math.min(length(), au.currentTime + 1);
    else if (e.key === "ArrowLeft") au.currentTime = Math.max(0, au.currentTime - 1);
    else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      playBtn.click();
    }
    paint();
  });

  // The two drafts: one shows at a time, switched by the pills or the main button.
  type View = "li" | "nl";
  let cur: View = "li";
  const sw = $("sw");
  const pill = sw.querySelector<HTMLElement>("i")!;
  const place = () => {
    const b = $(`t-${cur}`);
    pill.style.width = `${b.offsetWidth}px`;
    pill.style.transform = `translateX(${b.offsetLeft - 4}px)`;
  };
  const label = () => {
    if (stage.classList.contains("revealed")) $("goL").textContent = cur === "li" ? "See the newsletter" : "See the LinkedIn post";
  };
  const show = (v: View) => {
    cur = v;
    for (const k of ["li", "nl"] as const) {
      const t = $(`t-${k}`);
      t.setAttribute("aria-selected", String(k === v));
      t.tabIndex = k === v ? 0 : -1;
      $(`p-${k}`).classList.toggle("on", k === v);
      $(`p-${k}`).classList.remove("first");
    }
    place();
    label();
  };
  const toOutput = () => $("out").scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "start" });
  on(sw, "click", (e) => {
    const b = (e.target as HTMLElement).closest("button");
    if (b) show(b.id.slice(2) as View);
  });
  on(sw, "keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      show(cur === "li" ? "nl" : "li");
      $(`t-${cur}`).focus();
    }
  });
  on($("go"), "click", () => {
    if (!stage.classList.contains("revealed")) {
      stage.classList.add("revealed");
      tx.classList.add("done");
      au.pause();
      requestAnimationFrame(place);
      label();
      if (mobile()) {
        $("left").classList.add("collapsed");
        toOutput();
      }
    } else {
      show(cur === "li" ? "nl" : "li");
      if (mobile()) toOutput();
    }
  });
  on($("more"), "click", () => {
    const collapsed = $("left").classList.toggle("collapsed");
    $("more").textContent = collapsed ? "Show transcript" : "Hide transcript";
  });
  on(window, "resize", () => {
    if (stage.classList.contains("revealed")) place();
  });

  // Review demo: fix the flagged line, approve, schedule.
  const steps = (n: number) =>
    root.querySelectorAll<HTMLElement>("#steps li").forEach((li) => {
      const s = Number(li.dataset.s);
      li.className = s < n ? "done" : s === n ? "now" : "";
    });
  const appr = $<HTMLButtonElement>("appr");
  const sched = $<HTMLButtonElement>("sched");
  on($("fix"), "click", () => {
    $("claim").parentElement!.innerHTML =
      '<span class="edited" id="claim">It is one of the things I keep seeing employers get wrong,</span> and the mistakes look remarkably alike.';
    $("note").classList.add("ok");
    $("noteT").textContent = "Edited. The checks ran again and nothing else needs your attention.";
    $("fix").remove();
    const c1 = $("c1");
    c1.classList.remove("x");
    c1.innerHTML = '<svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>No claims or comparisons';
    $("log").textContent = "All checks passed";
    appr.disabled = false;
    steps(2);
    appr.focus();
  });
  on(appr, "click", () => {
    $("chip").classList.add("ok");
    $("chipT").textContent = "Approved";
    $("log").textContent = "Approved by Aisha Rahman, just now";
    appr.disabled = true;
    appr.textContent = "Approved";
    appr.classList.add("done");
    sched.disabled = false;
    steps(3);
    sched.focus();
  });
  on(sched, "click", () => {
    $("chipT").textContent = "Scheduled";
    $("log").textContent = "Goes out Tuesday at 9:00 am";
    sched.disabled = true;
    sched.textContent = "Scheduled";
    sched.classList.add("done");
    root.querySelectorAll<HTMLElement>("#steps li").forEach((li) => (li.className = "done"));
    $("again").hidden = false;
  });

  paint();
  return () => {
    cancelAnimationFrame(raf);
    au.pause();
  };
}

export function Landing({ fontClass }: { fontClass: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // "Run it again" puts the page back as it was by remounting it.
  const [run, setRun] = useState(0);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const controller = new AbortController();
    const stop = wire(root, controller.signal);
    const again = root.querySelector<HTMLElement>("#again");
    again?.addEventListener(
      "click",
      () => {
        const y = window.scrollY;
        setRun((n) => n + 1);
        requestAnimationFrame(() => {
          window.scrollTo({ top: y });
          document.getElementById("fix")?.focus({ preventScroll: true });
        });
      },
      { signal: controller.signal },
    );
    return () => {
      controller.abort();
      stop();
    };
  }, [run]);

  return <div key={run} ref={ref} className={`lp ${fontClass}`} dangerouslySetInnerHTML={{ __html: LANDING_HTML }} />;
}
