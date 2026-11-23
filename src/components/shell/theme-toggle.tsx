"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

const noSubscribe = () => () => {};

type ThemeToggleProps = {
  /** default: on paper, the selected part filled with ink. inverse: on the accent menu, filled with paper. */
  tone?: "default" | "inverse";
  className?: string;
};

// The selected part follows the theme on <html> through CSS (dark:), so it's right from the
// first paint: next-themes sets the attribute before the page shows. Only aria-pressed has to
// wait for hydration, when the stored choice is known in React.
const SEGMENTS = {
  default: {
    light: "bg-ink text-paper dark:bg-transparent dark:text-ink",
    dark: "text-ink dark:bg-ink dark:text-paper",
    border: "border-ink",
  },
  inverse: {
    light: "bg-paper text-accent dark:bg-transparent dark:text-paper",
    dark: "text-paper dark:bg-paper dark:text-accent",
    border: "border-paper",
  },
} as const;

const THEMES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

/**
 * Light | Dark segmented control: mono 11px uppercase, 1px border, 44px tall like the Menu
 * button. Choosing a part stores it (next-themes); until then the site follows the OS.
 */
export function ThemeToggle({ tone = "default", className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(noSubscribe, () => true, () => false);
  const styles = SEGMENTS[tone];

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className={cn("inline-flex h-11 border", styles.border, className)}
    >
      {THEMES.map(({ value, label }, index) => (
        <button
          key={value}
          type="button"
          aria-pressed={hydrated ? resolvedTheme === value : undefined}
          onClick={() => setTheme(value)}
          className={cn(
            "inline-flex h-full items-center px-3 font-mono text-[11px] leading-none font-medium tracking-[0.06em] uppercase underline-offset-4 hover:underline",
            index > 0 && cn("border-l", styles.border),
            styles[value],
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
