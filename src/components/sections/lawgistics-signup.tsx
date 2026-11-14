"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export function LawgisticsSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, list: "lawgistics" }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="mt-6 text-sm font-semibold text-[var(--color-accent)]">
        Done. We&apos;ll tell you before the next round opens.
      </p>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="lawgistics-email" className="sr-only">
          Email
        </label>
        <input
          id="lawgistics-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@uni.edu.au"
          className="flex-1 rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Remind me"}
        </button>
      </form>
      {status === "error" && (
        <p className="mt-3 text-xs text-[var(--color-muted)]">
          Couldn&apos;t save that just now. Mind trying again in a bit?
        </p>
      )}
    </>
  );
}
