"use client";

import { stagger, useAnimate } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { DURATION, EASE, STAGGER } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/reduced-motion";
import { Container } from "./container";
import { Grid } from "./grid";

// One cell per column; the extra ones hide where the grid has 4 (mobile) or 8 (tablet) columns.
const COLUMN_VISIBILITY = Array.from({ length: 12 }, (_, index) =>
  index < 4 ? "" : index < 8 ? "hidden md:block" : "hidden lg:block",
);

// The lines draw on the first page load of a visit only (DESIGN.md). Module scope outlives
// client-side navigations, so a later visit to the page renders them already drawn.
let hasDrawn = false;

type GridLinesProps = {
  className?: string;
};

/**
 * The decorative column lines (DESIGN.md: drawn behind the hero in grid-line colour),
 * aligned to the page grid. On the first load each line draws from the top (scaleY 0 → 1)
 * over 900ms, 40ms after the one before; with reduced motion they fade in over 150ms.
 * Put it inside a `relative isolate` parent: it fills that parent and sits behind its content.
 */
export function GridLines({ className }: GridLinesProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  // The server and the first client render agree (not drawn yet); later mounts start drawn.
  const [startUndrawn] = useState(() => !hasDrawn);

  useEffect(() => {
    if (hasDrawn) return;
    const lines = scope.current.querySelectorAll("[data-motion]");
    let draw;
    if (prefersReducedMotion()) {
      animate(lines, { scaleY: 1 }, { duration: 0 });
      draw = animate(lines, { opacity: [0, 1] }, { duration: DURATION.reduced, ease: EASE });
    } else {
      draw = animate(
        lines,
        { scaleY: [0, 1] },
        { duration: DURATION.slow, ease: EASE, delay: stagger(STAGGER.gridLine) },
      );
    }
    // Marked only once it has finished: an unmount part-way through draws again next time.
    void draw.then(() => {
      hasDrawn = true;
    });
  }, [animate, scope]);

  return (
    <div
      ref={scope}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
    >
      <Container className="h-full">
        <Grid className="h-full">
          {COLUMN_VISIBILITY.map((visibility, index) => (
            <div
              key={index}
              data-motion=""
              className={cn("origin-top border-x border-grid-line", visibility)}
              style={startUndrawn ? { transform: "scaleY(0)" } : undefined}
            />
          ))}
        </Grid>
      </Container>
    </div>
  );
}
