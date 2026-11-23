"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/reduced-motion";

/**
 * Site-wide Motion settings. reducedMotion follows the OS setting, as reducedMotion="user"
 * does, but live: "user" reads the setting once, so toggling it mid-visit wouldn't apply.
 * When it's on, Motion skips transform animations; the components swap in 150ms fades.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const reduceMotion = usePrefersReducedMotion();

  return <MotionConfig reducedMotion={reduceMotion ? "always" : "never"}>{children}</MotionConfig>;
}
