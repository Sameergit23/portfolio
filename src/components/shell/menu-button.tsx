"use client";

import { cn } from "@/lib/cn";
import { useMenu } from "./menu-provider";

/** DESIGN.md menu button: mono 12px uppercase "Menu +", 1px border, 44px tall. */
export function MenuButton({ className }: { className?: string }) {
  const { open, openMenu, triggerRef } = useMenu();

  return (
    <button
      ref={triggerRef}
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls="site-menu"
      onClick={openMenu}
      className={cn(
        "wipe relative inline-flex h-11 items-center gap-2 border border-ink px-4 type-label transition-colors hover:text-paper",
        className,
      )}
    >
      Menu
      <span aria-hidden="true" className="turn-on-hover">
        +
      </span>
    </button>
  );
}
