"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/toast";

type Status = "idle" | "submitting" | "success" | "error";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [shakeKey, setShakeKey] = useState(0);
  const [clearing, setClearing] = useState(false);
  const toast = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        toast("You're on the list");
      } else {
        setStatus("error");
        setShakeKey((k) => k + 1);
      }
    } catch {
      setStatus("error");
      setShakeKey((k) => k + 1);
    }
  }

  function clearEmail() {
    setClearing(true);
    window.setTimeout(() => {
      setEmail("");
      setClearing(false);
    }, 150);
  }

  return (
    <section className="bg-tomato px-5 py-20 text-paper sm:px-8 md:py-28">
      <div className="grid gap-10 md:grid-cols-12 md:gap-6">
        <h2 className="serif md:col-span-6" style={{ fontSize: "clamp(2.75rem, 5vw, 5.5rem)" }}>
          I test a stupid amount of AI.
        </h2>

        <div className="md:col-span-5 md:col-start-8 md:pt-4">
          <p className="text-lg leading-relaxed">
            Once a week I&apos;ll send you the stuff that was actually worth keeping.
          </p>

          {status === "success" ? (
            <p className="wide mt-8 text-xl text-acid">You&apos;re officially in my AI rabbit hole.</p>
          ) : (
            <form
              key={shakeKey}
              onSubmit={handleSubmit}
              className={`mt-8 flex flex-col gap-5 ${status === "error" ? "shake" : ""}`}
            >
              {/* A chat composer: prompt mark, the field, then send. */}
              <div className="flex items-center gap-2 rounded-[1.6rem] border-2 border-paper py-2 pl-5 pr-2 focus-within:bg-paper/10">
                <span aria-hidden className="text-2xl leading-none">
                  ›
                </span>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Type your email…"
                  style={{
                    opacity: clearing ? 0 : 1,
                    transition: "opacity 150ms ease",
                  }}
                  className="min-w-0 flex-1 bg-transparent py-2 text-lg text-paper outline-none placeholder:text-paper/75"
                />
                {email.length > 0 && (
                  <button
                    type="button"
                    onClick={clearEmail}
                    aria-label="Clear email"
                    className="px-1 text-2xl leading-none text-paper"
                  >
                    ×
                  </button>
                )}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  aria-label="Send"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper text-xl text-tomato transition-colors hover:bg-acid hover:text-ink disabled:opacity-60"
                >
                  ↑
                </button>
              </div>
              <p className="wide text-sm" aria-live="polite">
                {status === "submitting" ? (
                  <span className="inline-flex items-center gap-3">
                    Thinking
                    <span className="typing-dots">
                      <span />
                      <span />
                      <span />
                    </span>
                  </span>
                ) : (
                  "↑ Send me the good stuff"
                )}
              </p>
            </form>
          )}

          {status === "error" && (
            <p className="mt-4 text-sm">Couldn&apos;t save that just now — mind trying again in a bit?</p>
          )}

          <p className="mt-6 text-sm">No daily &quot;AI NEWS 🚨&quot;. Promise.</p>
        </div>
      </div>
    </section>
  );
}
