"use client";

import { useEffect, useRef } from "react";
import { VideoControl } from "@/components/ui/video-control";

type PortraitControlsProps = {
  flipped: boolean;
  onFlip: () => void;
  original: boolean;
  onOriginal: () => void;
  /** Someone is about to switch the paper, so its picture can start loading. */
  onNearOriginal: () => void;
  moving: boolean;
  onMoving: () => void;
};

/** The strip at the bottom of the window where the "Ask about me" button floats, in px. */
const CORNER = 80;

/** One row of joined 44px cells, or two rows on a narrow frame. */
const CELL = "-mr-px justify-center whitespace-nowrap bg-paper px-2 last:mr-0 focus-visible:z-10 aria-pressed:bg-ink aria-pressed:text-paper";

/** Under the portrait: turn it over, switch its paper, and stop or start its motion. */
export function PortraitControls(props: PortraitControlsProps) {
  const { flipped, onFlip, original, onOriginal, onNearOriginal, moving, onMoving } = props;
  const group = useRef<HTMLDivElement>(null);

  // While these buttons pass through the corner where "Ask about me" floats, that button steps
  // aside (html[data-corner-taken], in ask-about-me.tsx), so it never covers them.
  useEffect(() => {
    const element = group.current;
    if (!element) return;
    const root = document.documentElement;
    let observer: IntersectionObserver | undefined;
    const watch = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(
        ([entry]) => root.toggleAttribute("data-corner-taken", entry.isIntersecting),
        { rootMargin: `${Math.min(0, CORNER - window.innerHeight)}px 0px 0px` },
      );
      observer.observe(element);
    };
    watch();
    window.addEventListener("resize", watch);
    return () => {
      window.removeEventListener("resize", watch);
      observer?.disconnect();
      root.removeAttribute("data-corner-taken");
    };
  }, []);

  return (
    <div
      ref={group}
      role="group"
      aria-label="Portrait"
      className="portrait-controls relative mt-5 grid grid-cols-2 @min-[20.25rem]:grid-cols-[1.42fr_1.06fr_0.82fr]"
    >
      <VideoControl
        icon="flip"
        label="Flip portrait"
        aria-pressed={flipped}
        onClick={onFlip}
        className={`${CELL} col-span-2 mr-0 -mb-px @min-[20.25rem]:col-span-1 @min-[20.25rem]:-mr-px @min-[20.25rem]:mb-0`}
      />
      <VideoControl
        icon="paper"
        label="Original"
        of="yellow paper"
        aria-pressed={original}
        onClick={onOriginal}
        onPointerEnter={onNearOriginal}
        onFocus={onNearOriginal}
        className={CELL}
      />
      <VideoControl
        icon={moving ? "pause" : "play"}
        label={moving ? "Pause" : "Play"}
        of="the portrait’s motion"
        onClick={onMoving}
        className={CELL}
      />
    </div>
  );
}
