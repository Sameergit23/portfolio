"use client";

import { useTheme } from "next-themes";
import { useState, useSyncExternalStore } from "react";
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
    light: "text-paper dark:text-ink",
    dark: "text-ink dark:text-paper",
    block: "bg-ink",
    border: "border-ink",
  },
  inverse: {
    light: "text-accent dark:text-paper",
    dark: "text-paper dark:text-accent",
    block: "bg-paper",
    border: "border-paper",
  },
} as const;

const THEMES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

/**
 * Light | Dark segmented control: mono 11px uppercase, 1px border, 44px tall like the Menu
 * button. One filled block sits under the selected part and slides across when the other is
 * chosen. Choosing a part stores it (next-themes); until then the site follows the OS.
 *
 * The block after "heavy-dragonfly-92" by Pradeepsaranbishnoi (MIT):
 * https://uiverse.io/Pradeepsaranbishnoi/heavy-dragonfly-92
 */
export function ThemeToggle({ tone = "default", className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(noSubscribe, () => true, () => false);
  // Set by the first switch made here, so the block doesn't slide in on page load. It's an
  // animation rather than a transition because next-themes turns transitions off while it swaps
  // the colours (disableTransitionOnChange in the root layout).
  const [switched, setSwitched] = useState(false);
  const styles = SEGMENTS[tone];

  const choose = (value: string) => {
    if (value !== resolvedTheme) setSwitched(true);
    setTheme(value);
  };

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className={cn("relative isolate inline-grid h-11 grid-cols-2 border", styles.border, className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0 left-0 -z-10 w-1/2 dark:translate-x-full",
          switched && "animate-slide-from-right dark:animate-slide-from-left",
          styles.block,
        )}
      />
      {THEMES.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={hydrated ? resolvedTheme === value : undefined}
          onClick={() => choose(value)}
          className={cn(
            "inline-flex h-full items-center justify-center px-3 font-mono text-[11px] leading-none font-medium tracking-[0.06em] uppercase underline-offset-4 hover:underline",
            styles[value],
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
