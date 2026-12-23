"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@/components/ui/check-icon";

const RESET_AFTER_MS = 2000;

type CopyButtonProps = {
  /** The text to put on the clipboard. */
  text: string;
  /** What it is, for screen readers, e.g. "email address". */
  label: string;
  /** Show the label too, where nothing beside the button says what it copies. */
  showLabel?: boolean;
};

/**
 * Mono outline button (like the Menu button) that copies `text` with the Clipboard API. The
 * label reads "Copied" with a check for 2 seconds and a polite live region announces it. Where the
 * clipboard is blocked (an insecure page, a denied permission) it reads "Failed" instead.
 */
export function CopyButton({ text, label, showLabel = false }: CopyButtonProps) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    let outcome: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      outcome = "failed";
    }
    setResult(outcome);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setResult(null), RESET_AFTER_MS);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="wipe relative inline-flex h-11 min-w-28 items-center justify-center gap-2 border border-ink px-4 type-label transition-colors hover:text-paper"
      >
        <span>
          {result === "copied" ? "Copied" : result === "failed" ? "Failed" : "Copy"}
          <span className={showLabel && !result ? undefined : "sr-only"}> {label}</span>
        </span>
        {result === "copied" && <CheckIcon />}
      </button>
      <span role="status" className="sr-only">
        {result === "copied"
          ? `Copied the ${label}.`
          : result === "failed"
            ? `Couldn’t copy the ${label}. Select it and copy it instead.`
            : ""}
      </span>
    </>
  );
}
