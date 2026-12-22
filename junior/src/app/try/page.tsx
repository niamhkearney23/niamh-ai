import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/ui";
import { Wordmark } from "@/components/wordmark";
import { samplesOpen } from "@/lib/samples";
import { TryForm } from "./try-form";

// Reads the environment on each visit, so samples open as soon as everything is connected.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Try Junior free",
  description: "Send Junior part of a judgment or your notes and get a LinkedIn post and a client newsletter back, checked against the publicity rules.",
};

export default function TryPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 lg:py-10">
      <Wordmark />
      <div className="mt-12 grid items-start gap-10 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <h1 className="font-display text-[2.75rem] leading-[0.98] tracking-[-0.05em] text-ink sm:text-6xl">See what Junior writes before you sign up.</h1>
          <p className="mt-6 max-w-[46ch] text-lg text-ink-2">
            Paste part of a judgment or your own notes. Junior writes a LinkedIn post and a client newsletter from it and
            checks both against the publicity rules. It is free, once per email address, and takes about a minute.
          </p>
        </div>
        <div>
          {samplesOpen() ? (
            <TryForm />
          ) : (
            <Notice tone="accent">Free drafts open very soon. Please check back in a few days.</Notice>
          )}
          <p className="mt-6 text-sm text-muted">
            Junior removes IC numbers, phone numbers, email addresses and likely names from your text, then sends it to
            Anthropic&apos;s Claude to write the drafts. We keep the drafts for 30 days and delete your text as soon as they are
            written.{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              Privacy notice
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
