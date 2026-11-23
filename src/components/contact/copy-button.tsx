"use client";

import { useEffect, useRef, useState } from "react";

const RESET_AFTER_MS = 2000;

type CopyButtonProps = {
  /** The text to put on the clipboard. */
  text: string;
  /** What it is, for screen readers, e.g. "email address". */
  label: string;
};

/**
 * Mono outline button (like the Menu button) that copies `text` with the Clipboard API. The
 * label reads "Copied" for 2 seconds and a polite live region announces it. Where the
 * clipboard is blocked (an insecure page, a denied permission) it reads "Failed" instead.
 */
export function CopyButton({ text, label }: CopyButtonProps) {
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
        className="inline-flex h-11 min-w-24 items-center justify-center border border-ink px-4 type-label transition-colors hover:bg-ink hover:text-paper"
      >
        {result === "copied" ? "Copied" : result === "failed" ? "Failed" : "Copy"}
        <span className="sr-only"> {label}</span>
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
