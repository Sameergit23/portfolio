"use client";

import { useAnimate } from "motion/react";
import { useCallback } from "react";
import { useStory } from "@/components/motion/use-story";
import { VideoControl } from "@/components/ui/video-control";
import { cn } from "@/lib/cn";
import { DRAW_FROM_LEFT, DURATION, EASE, RISE, RISE_FROM, STAGGER } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/reduced-motion";
import type { VisualItem } from "./visuals";

const COLUMNS: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/** The numbered squares are 48px and the travelling one 12px, so this centres it in them. */
const CENTRE = (48 - 12) / 2;

/**
 * How something moves through a system: an accent square travels from step to step, and each
 * step fills in and explains itself as the square arrives. Across on one line from 1024px,
 * downwards below. It plays once in view, with a Replay button; with reduced motion the steps
 * fade in together, and without JavaScript they simply show.
 */
export function Flow({ steps, label }: { steps: VisualItem[]; label: string }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();

  const play = useCallback(() => {
    const root = scope.current;
    if (!root) return;
    const all = (name: string) => Array.from(root.querySelectorAll<HTMLElement>(`[data-flow="${name}"]`));
    const [packet] = all("packet");
    const stops = all("stop");
    const fills = all("fill");
    const texts = all("text");

    if (prefersReducedMotion()) {
      animate([...all("across"), ...all("down")], { scaleX: 1, scaleY: 1 }, { duration: 0 });
      animate(texts, { y: 0 }, { duration: 0 });
      animate([...fills, ...texts], { opacity: [0, 1] }, { duration: DURATION.reduced, ease: EASE });
      return;
    }

    fills.forEach((fill, index) => {
      const delay = index * STAGGER.step;
      animate(fill, { opacity: [0, 1] }, { duration: DURATION.fast, ease: EASE, delay });
      animate(
        texts[index],
        { opacity: [0, 1], y: [RISE, 0] },
        { duration: DURATION.base, ease: EASE, delay },
      );
    });
    all("across").forEach((line, index) =>
      animate(line, { scaleX: [0, 1] }, { duration: STAGGER.step, ease: EASE, delay: index * STAGGER.step }),
    );
    all("down").forEach((line, index) =>
      animate(line, { scaleY: [0, 1] }, { duration: STAGGER.step, ease: EASE, delay: index * STAGGER.step }),
    );

    const duration = (stops.length - 1) * STAGGER.step;
    animate(
      packet,
      {
        x: stops.map((stop) => stop.offsetLeft + CENTRE),
        y: stops.map((stop) => stop.offsetTop + CENTRE),
      },
      { duration, ease: stops.slice(1).map(() => EASE) },
    );
    // It lands on the last step, which is the accent one, and hands over to it.
    animate(packet, { opacity: [1, 1, 0] }, { duration: duration + DURATION.fast, times: [0, 0.95, 1] });
  }, [animate, scope]);

  useStory(scope, play);

  return (
    <div ref={scope} className="col-span-full my-6 lg:col-span-10 lg:col-start-3">
      <div className="relative">
      <ol aria-label={label} className={cn("grid gap-y-8 lg:gap-x-6", COLUMNS[steps.length])}>
        {steps.map(({ title, text }, index) => {
          const last = index === steps.length - 1;
          return (
            <li key={title} data-flow="stop" className="relative grid grid-cols-[48px_1fr] gap-x-5 lg:block">
              {!last && (
                <>
                  <span
                    data-flow="down"
                    data-motion
                    style={{ transform: "scaleY(0)" }}
                    aria-hidden="true"
                    className="absolute top-12 -bottom-8 left-6 w-px origin-top bg-ink lg:hidden"
                  />
                  <span
                    data-flow="across"
                    data-motion
                    style={DRAW_FROM_LEFT}
                    aria-hidden="true"
                    className="absolute top-6 -right-6 left-12 hidden h-px bg-ink lg:block"
                  />
                </>
              )}
              <span aria-hidden="true" className="relative grid size-12 place-items-center border border-ink type-label">
                {index + 1}
                <span
                  data-flow="fill"
                  data-motion
                  style={{ opacity: 0 }}
                  className={cn(
                    "absolute -inset-px grid place-items-center text-paper",
                    last ? "bg-accent" : "bg-ink",
                  )}
                >
                  {index + 1}
                </span>
              </span>
              <div data-flow="text" data-motion style={RISE_FROM}>
                <p className="type-h3 lg:mt-6">{title}</p>
                <p className="mt-2 type-body">{text}</p>
              </div>
            </li>
          );
        })}
      </ol>
        <span
          data-flow="packet"
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute top-0 left-0 size-3 bg-accent"
        />
      </div>
      <VideoControl icon="replay" label="Replay" of={label.toLowerCase()} onClick={play} className="mt-8" />
    </div>
  );
}
