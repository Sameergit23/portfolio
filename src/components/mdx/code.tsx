import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { PROSE } from "./prose";

// JetBrains Mono's programming ligatures draw => as ⇒ and === as one long bar. Code is shown
// to be read and copied character by character, so they're off.
const NO_LIGATURES = "[font-variant-ligatures:none]";

/**
 * `inline code`: mono on surface inside a 1px rule. Code inside a <pre> skips that chip;
 * CodeBlock styles it instead.
 */
export function InlineCode({ className, ...props }: ComponentPropsWithoutRef<"code">) {
  return (
    <code
      {...props}
      className={cn(
        "font-mono",
        NO_LIGATURES,
        "[:not(pre)>&]:border [:not(pre)>&]:border-ink [:not(pre)>&]:bg-surface [:not(pre)>&]:px-1 [:not(pre)>&]:text-[0.875em] [:not(pre)>&]:break-words [:not(pre)>&]:box-decoration-clone",
        className,
      )}
    />
  );
}

/**
 * The <figure> that rehype-pretty-code wraps each fenced block in: it sits in the reading
 * column and may shrink below its longest line (min-w-0), so the block scrolls instead of
 * widening the grid. A title (```ts title="auth.ts") shows above the block as a label.
 */
export function CodeFigure({ className, ...props }: ComponentPropsWithoutRef<"figure">) {
  return (
    <figure
      {...props}
      className={cn(
        PROSE,
        "min-w-0 [&>figcaption]:mb-2 [&>figcaption]:type-label [&>figcaption]:text-muted",
        className,
      )}
    />
  );
}

/**
 * Fenced code, highlighted at build time (src/lib/mdx/rehype-code.mjs): mono on surface in a
 * 1px rule, scrolling sideways when a line is long. Keyword colour and weight per theme come
 * from --code-keyword and --code-keyword-weight in globals.css.
 */
export function CodeBlock({ className, ...props }: ComponentPropsWithoutRef<"pre">) {
  return (
    <pre
      {...props}
      // Focusable, so keyboard users can scroll a long line.
      tabIndex={0}
      className={cn(
        "overflow-x-auto border border-ink bg-surface p-4 font-mono text-[16px] leading-[1.6] [scrollbar-width:thin]",
        NO_LIGATURES,
        className,
      )}
    />
  );
}
