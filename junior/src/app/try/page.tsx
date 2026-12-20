import type { Metadata } from "next";
import Link from "next/link";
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
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 px-5 py-12">
      <Link href="/" className="flex items-baseline gap-2">
        <span className="font-serif text-2xl text-ink">Junior</span>
        <span className="label">by Lawgistics</span>
      </Link>
      <p className="label">Free sample</p>
      <h1 className="font-serif text-4xl leading-tight text-ink">See what Junior writes before you sign up.</h1>
      <p className="text-[15px] text-ink-2">
        Paste part of a judgment or your own notes. Junior writes a LinkedIn post and a client newsletter from it and checks
        both against the publicity rules. It is free, once per email address, and takes about a minute.
      </p>
      {samplesOpen() ? (
        <TryForm />
      ) : (
        <p className="rounded-md border border-line bg-surface p-4 text-[15px] text-ink-2">
          Free drafts open very soon. Please check back in a few days.
        </p>
      )}
      <p className="text-xs text-muted">
        Junior removes IC numbers, phone numbers, email addresses and likely names from your text, then sends it to
        Anthropic&apos;s Claude to write the drafts. We keep the drafts for 30 days and delete your text as soon as they are
        written.{" "}
        <Link href="/privacy" className="underline underline-offset-4">
          Privacy notice
        </Link>
      </p>
    </main>
  );
}
