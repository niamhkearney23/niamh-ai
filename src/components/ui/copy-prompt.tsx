"use client";

import { useState } from "react";
import { SwapText } from "@/components/ui/swap-text";
import { useToast } from "@/components/ui/toast";

export function CopyPrompt({
  prompt,
  label = "Prompt",
}: {
  prompt: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      // Clipboard API unavailable — the prompt is still fully visible to select and copy by hand.
    }
    setCopied(true);
    toast("Copied to clipboard");
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="bg-acid p-6 sm:p-8">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
        <span className="wide text-xs">{label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="underline-grow text-sm font-medium"
        >
          <SwapText value={copied ? "Copied ✓" : "Copy"} />
        </button>
      </div>
      <p className="serif mt-5 text-[1.75rem] leading-[1.15] sm:text-[2rem]">{prompt}</p>
    </div>
  );
}
