import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type DisclosureProps = {
  /** The always-visible line, e.g. a question. */
  summary: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * A native <details> row: a line with a + that opens what's under it. The closed text stays in the
 * page, so find-in-page and search engines reach it, and it works without JavaScript.
 */
export function Disclosure({ summary, children, className }: DisclosureProps) {
  return (
    <details className={cn("group/disclosure", className)}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
        {summary}
        <span
          aria-hidden="true"
          className="shrink-0 font-mono text-[24px] leading-none transition-transform group-open/disclosure:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="animate-rise-in pb-6">{children}</div>
    </details>
  );
}
