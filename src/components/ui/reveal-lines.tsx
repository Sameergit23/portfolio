import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

type RevealLinesProps = {
  lines: readonly string[];
  accentStop: boolean;
  /**
   * load: a CSS animation that starts as soon as the page paints.
   * view: each line waits below its mask (y 100%) until RevealTextOnView plays it.
   */
  mode: "load" | "view";
};

/**
 * A heading's lines, each inside its own overflow mask. Real text throughout, so screen
 * readers and search engines read the heading as written: nothing is duplicated or hidden.
 */
export function RevealLines({ lines, accentStop, mode }: RevealLinesProps) {
  return lines.map((line, index) => {
    const last = index === lines.length - 1;
    return (
      // The mask clips the line as it rises. The line's bottom padding keeps descenders inside
      // the mask and makes y 100% clear it completely; the negative margin cancels the padding.
      <span key={index} className="-mb-[0.15em] block overflow-clip">
        <span
          data-motion={mode === "view" ? "" : undefined}
          className={cn("block pb-[0.15em]", mode === "load" && "animate-reveal-line")}
          style={
            mode === "load"
              ? ({ "--line": index } as CSSProperties)
              : { transform: "translateY(100%)" }
          }
        >
          {line}
          {last && accentStop && <span className="text-accent">.</span>}
          {/* A trailing space keeps words apart in copied text and the accessible name. */}
          {!last && " "}
        </span>
      </span>
    );
  });
}
