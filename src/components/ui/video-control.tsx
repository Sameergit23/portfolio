import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

const ICONS = {
  play: <path d="M3 1.5v13l11-6.5z" />,
  pause: <path d="M2.5 2h4v12h-4zM9.5 2h4v12h-4z" />,
  replay: (
    <path d="M13.5 2v4.5H9M13 6.5A5.75 5.75 0 1 0 13.75 9" fill="none" stroke="currentColor" strokeWidth="2" />
  ),
} as const;

type VideoControlProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & {
  icon: keyof typeof ICONS;
  /** Seen on the button, e.g. "Pause". */
  label: string;
  /** Read out after the label, e.g. "the ByteHUB video". */
  of: string;
};

/** A 44px mono button that plays, pauses or replays a moving picture, in the Menu button's style. */
export function VideoControl({ icon, label, of, className, ...rest }: VideoControlProps) {
  return (
    <button
      type="button"
      className={cn(
        "wipe wipe-ink relative inline-flex h-11 shrink-0 items-center gap-2 border border-ink px-4 type-label transition-colors hover:text-paper",
        className,
      )}
      {...rest}
    >
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false" className="size-3">
        {ICONS[icon]}
      </svg>
      {label}
      <span className="sr-only"> {of}</span>
    </button>
  );
}
