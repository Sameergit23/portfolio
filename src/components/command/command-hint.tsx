"use client";

import { cn } from "@/lib/cn";
import { useCommandPalette } from "./command-palette";
import { ShortcutKeys } from "./shortcut-keys";

/** The top bar's small shortcut button: opens the command palette and shows its keys. */
export function CommandHint({ className }: { className?: string }) {
  const { openPalette, preloadPalette } = useCommandPalette();

  return (
    <button
      type="button"
      onClick={openPalette}
      onPointerEnter={preloadPalette}
      onFocus={preloadPalette}
      aria-haspopup="dialog"
      aria-keyshortcuts="Meta+K Control+K"
      className={cn(
        "wipe relative h-11 items-center border border-ink px-2 font-mono text-[11px] leading-none font-medium tracking-[0.06em] uppercase transition-colors hover:text-paper",
        className,
      )}
    >
      {/* Read as "Search Ctrl K" (or "Search ⌘K"): the visible keys stay part of the name. */}
      <span className="sr-only">Search </span>
      <ShortcutKeys />
    </button>
  );
}
