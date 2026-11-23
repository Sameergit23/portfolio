import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TagProps = {
  /** outline: 1px ink border. filled: ink background (DESIGN.md uses it for "Live product"). */
  variant?: "outline" | "filled";
  children: ReactNode;
  className?: string;
};

/** DESIGN.md tag: 1px border, mono 11px uppercase, 5px 9px padding. */
export function Tag({ variant = "outline", children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center border border-ink px-[9px] py-[5px] font-mono text-[11px] leading-[1.4] font-medium tracking-[0.06em] uppercase",
        variant === "filled" ? "bg-ink text-paper" : "text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}
