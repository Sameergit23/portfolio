import { cn } from "@/lib/cn";

/**
 * Square-cut check in currentColor, 12px by default, drawn from left to right as it appears:
 * a mask slides in from the left while the mark inside it slides the other way and so stays
 * put. Decorative, so hidden from assistive tech.
 *
 * After "ancient-turtle-91" by andrew-manzyk (MIT): https://uiverse.io/andrew-manzyk/ancient-turtle-91
 */
export function CheckIcon({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block size-3 shrink-0 animate-slide-from-left overflow-hidden", className)}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="square"
        focusable="false"
        className="block size-full animate-slide-from-right"
      >
        <path d="M2.5 8.5l3.5 3.5 7.5-8" />
      </svg>
    </span>
  );
}
