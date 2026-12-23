"use client";

import { inView, stagger, useAnimate } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { DURATION, EASE, IN_VIEW_MARGIN, RISE, STAGGER, STORY_MARGIN } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/reduced-motion";

type RiseInViewProps = {
  className?: string;
  /**
   * Items to animate carry `data-motion` and start from RISE_FROM; lines carry
   * `data-motion="draw"` and start from DRAW_FROM_LEFT or DRAW_FROM_RIGHT (src/lib/motion.ts).
   */
  children: ReactNode;
  /** Time between items, from STAGGER. Defaults to 80ms. */
  pace?: number;
  /** When the group counts as in view. Defaults to 10% clear of the bottom of the viewport. */
  margin?: typeof IN_VIEW_MARGIN | typeof STORY_MARGIN;
};

/**
 * Fades its `data-motion` items in and rises them into place, 80ms apart (or `pace`), once, when the
 * group scrolls into view; `data-motion="draw"` lines draw across over 900ms at the same time.
 * With reduced motion items only fade, over 150ms, and lines simply appear. Values aren't
 * counted up: the text arrives as written.
 */
export function RiseInView({
  className,
  children,
  pace = STAGGER.stat,
  margin = IN_VIEW_MARGIN,
}: RiseInViewProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const played = useRef(false);

  useEffect(() => {
    const group = scope.current;
    if (!group || played.current) return;

    const stop = inView(
      group,
      () => {
        played.current = true;
        stop();
        const all = Array.from(group.querySelectorAll<HTMLElement>("[data-motion]"));
        const lines = all.filter((el) => el.dataset.motion === "draw");
        const items = all.filter((el) => el.dataset.motion !== "draw");
        const reduced = prefersReducedMotion();

        if (lines.length > 0) {
          animate(
            lines,
            { scaleX: [0, 1] },
            reduced ? { duration: 0 } : { duration: DURATION.slow, ease: EASE },
          );
        }
        if (items.length === 0) return;
        if (reduced) {
          animate(items, { y: 0 }, { duration: 0 });
          animate(items, { opacity: [0, 1] }, { duration: DURATION.reduced, ease: EASE });
        } else {
          animate(
            items,
            { opacity: [0, 1], y: [RISE, 0] },
            { duration: DURATION.base, ease: EASE, delay: stagger(pace) },
          );
        }
      },
      { margin },
    );
    return stop;
  }, [animate, scope, pace, margin]);

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
