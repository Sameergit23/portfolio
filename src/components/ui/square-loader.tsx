import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

const SQUARES = Array.from({ length: 9 }, (_, index) => index);

/**
 * Nine 4px squares lighting up in turn, in currentColor, for a wait of unknown length. It's
 * decoration: always put words such as "Sending…" beside it.
 *
 * After "ugly-shrimp-50" by JkHuger (MIT): https://uiverse.io/JkHuger/ugly-shrimp-50
 */
export function SquareLoader({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-grid shrink-0 grid-cols-3 gap-px", className)}>
      {SQUARES.map((index) => (
        <span
          key={index}
          style={{ "--item": index } as CSSProperties}
          className="size-1 animate-square-pulse bg-current"
        />
      ))}
    </span>
  );
}
