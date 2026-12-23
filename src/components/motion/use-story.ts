"use client";

import { inView } from "motion/react";
import { useEffect, useRef, type RefObject } from "react";
import { STORY_MARGIN } from "@/lib/motion";

/** Plays an animation once, when its element is well inside the viewport. */
export function useStory(ref: RefObject<HTMLElement | null>, play: () => void) {
  const played = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || played.current) return;
    const stop = inView(
      element,
      () => {
        played.current = true;
        stop();
        play();
      },
      { margin: STORY_MARGIN },
    );
    return stop;
  }, [ref, play]);
}
