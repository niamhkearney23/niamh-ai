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
              <div className="relative">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  style={{
                    opacity: clearing ? 0 : 1,
                    transition: "opacity 150ms ease",
                  }}
                  className="w-full border-b border-paper bg-transparent py-3 pr-9 text-lg text-paper outline-none placeholder:text-paper/70 focus:border-b-2"
                />
                {email.length > 0 && (
                  <button
                    type="button"
                    onClick={clearEmail}
                    aria-label="Clear email"
                    className="absolute right-1 top-1/2 -translate-y-1/2 text-2xl leading-none text-paper"
                  >
                    ×
                  </button>
                )}
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="wide self-start bg-paper px-6 py-4 text-base text-tomato transition-colors hover:bg-acid hover:text-ink disabled:opacity-60"
              >
                <SwapText value={status === "submitting" ? "Sending…" : "Send me the good stuff"} />
              </button>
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
