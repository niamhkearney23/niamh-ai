"use client";

import { useState } from "react";
import { SwapText } from "@/components/ui/swap-text";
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
    <div className="mx-auto max-w-xl text-center">
      <p className="text-2xl font-bold tracking-tight sm:text-3xl">I test a stupid amount of AI.</p>
      <p className="mt-3 text-base text-[var(--color-muted)]">
        Once a week I&apos;ll send you the stuff that was actually worth keeping.
      </p>

      {status === "success" ? (
        <p className="mt-6 text-sm font-semibold text-[var(--color-accent)]">
          You&apos;re officially in my AI rabbit hole.
        </p>
      ) : (
        <form
          key={shakeKey}
          onSubmit={handleSubmit}
          className={`mt-6 flex flex-col gap-3 sm:flex-row ${status === "error" ? "shake" : ""}`}
        >
          <div className="relative flex-1">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              style={{
                opacity: clearing ? 0 : 1,
                transition: "opacity 150ms ease",
              }}
              className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 pr-9 text-sm outline-none focus:border-[var(--color-accent)]"
            />
            {email.length > 0 && (
              <button
                type="button"
                onClick={clearEmail}
                aria-label="Clear email"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              >
                ×
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] disabled:opacity-60"
          >
            <SwapText value={status === "submitting" ? "Sending…" : "Send me the good stuff"} />
          </button>
        </form>
      )}

      {status === "error" && (
        <p className="mt-3 text-xs text-[var(--color-muted)]">
          Couldn&apos;t save that just now — mind trying again in a bit?
        </p>
      )}

      <p className="mt-4 text-xs text-[var(--color-muted)]">
        No daily &quot;AI NEWS 🚨&quot;. Promise.
      </p>
    </div>
  );
}
