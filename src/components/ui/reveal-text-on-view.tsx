"use client";

import { inView, stagger, useAnimate } from "motion/react";
import { useEffect, useRef } from "react";
import { DURATION, EASE, IN_VIEW_MARGIN, STAGGER } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/reduced-motion";
import { RevealLines } from "./reveal-lines";

type RevealTextOnViewProps = {
  as: "h1" | "h2" | "h3" | "p";
  lines: readonly string[];
  accentStop: boolean;
  id?: string;
  className?: string;
};

/**
 * RevealText's trigger="view": the lines wait below their masks and rise, 80ms apart, once,
 * when the heading scrolls into view. With reduced motion they fade in over 150ms instead.
 */
export function RevealTextOnView({ as: Tag, lines, accentStop, id, className }: RevealTextOnViewProps) {
  const [scope, animate] = useAnimate();
  // Survives Next.js hiding and re-showing a page it keeps mounted, so the reveal never replays.
  const played = useRef(false);

  useEffect(() => {
    const heading: HTMLElement | null = scope.current;
    if (!heading || played.current) return;

    const stop = inView(
      heading,
      () => {
        played.current = true;
        stop();
        const targets = heading.querySelectorAll("[data-motion]");
        if (prefersReducedMotion()) {
          animate(targets, { y: "0%" }, { duration: 0 });
          animate(targets, { opacity: [0, 1] }, { duration: DURATION.reduced, ease: EASE });
        } else {
          animate(
            targets,
            { y: ["100%", "0%"] },
            { duration: DURATION.base, ease: EASE, delay: stagger(STAGGER.line) },
          );
        }
      },
      { margin: IN_VIEW_MARGIN },
    );
    return stop;
  }, [animate, scope]);

  return (
    <Tag ref={scope} id={id} className={className}>
      <RevealLines lines={lines} accentStop={accentStop} mode="view" />
    </Tag>
  );
}
