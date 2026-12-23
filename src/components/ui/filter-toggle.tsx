import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type FilterToggleProps = {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
};

/** One choice in a filter group (the blog's categories, the gallery): DESIGN.md tag type, 44px tall. */
export function FilterToggle({ pressed, onClick, children }: FilterToggleProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "inline-flex h-11 items-center border border-ink px-4 font-mono text-[11px] leading-none font-medium tracking-[0.06em] uppercase underline-offset-4 transition-colors",
        pressed ? "bg-ink text-paper" : "hover:underline",
      )}
    >
      {children}
    </button>
  );
}
