"use client";

import { inView, stagger, useAnimate } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { DURATION, EASE, IN_VIEW_MARGIN, RISE, STAGGER } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/reduced-motion";

type RiseInViewProps = {
  className?: string;
  /** Items to animate carry `data-motion` and start from RISE_FROM (src/lib/motion.ts). */
  children: ReactNode;
};

/**
 * Fades its `data-motion` items in and rises them into place, 80ms apart, once, when the
 * group scrolls into view. With reduced motion they only fade, over 150ms. Values aren't
 * counted up: the text arrives as written.
 */
export function RiseInView({ className, children }: RiseInViewProps) {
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
        const items = group.querySelectorAll("[data-motion]");
        if (prefersReducedMotion()) {
          animate(items, { y: 0 }, { duration: 0 });
          animate(items, { opacity: [0, 1] }, { duration: DURATION.reduced, ease: EASE });
        } else {
          animate(
            items,
            { opacity: [0, 1], y: [RISE, 0] },
            { duration: DURATION.base, ease: EASE, delay: stagger(STAGGER.stat) },
          );
        }
      },
      { margin: IN_VIEW_MARGIN },
    );
    return stop;
  }, [animate, scope]);

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
