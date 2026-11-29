import type { CSSProperties } from "react";
import { StackMark } from "@/components/ui/stack-mark";
import { isFill } from "@/content/fill";

/**
 * Case study › Stack: each technology with its logo. The rows rise in one after another as the
 * page paints, 60ms apart (animate-stack-item; a 150ms fade with reduced motion), and a row's
 * logo turns accent and lifts while it's hovered. A [FILL] note shows as plain muted text.
 */
export function StackList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li
          key={item}
          className="group/marks animate-stack-item flex items-center gap-2"
          style={{ "--item": index } as CSSProperties}
        >
          {isFill(item) ? (
            <span className="text-muted">{item}</span>
          ) : (
            <>
              <StackMark name={item} className="size-4" />
              <span>{item}</span>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
