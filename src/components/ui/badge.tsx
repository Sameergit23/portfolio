import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeProps = {
  /** Badge text, e.g. "Open to fresher roles & freelance". */
  children: ReactNode;
  /** default: ink border, accent square. inverse: paper border and square, for accent or ink blocks. */
  tone?: "default" | "inverse";
  className?: string;
};

/** DESIGN.md availability badge: 1px border, 8px square, mono 12px uppercase. */
export function Badge({ children, tone = "default", className }: BadgeProps) {
  const inverse = tone === "inverse";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border px-4 py-2 type-label",
        inverse ? "border-paper" : "border-ink",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-2 shrink-0", inverse ? "bg-paper" : "bg-accent")} />
      {children}
    </span>
  );
}
