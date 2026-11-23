import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** Whether the visitor asks for reduced motion right now. Call it at the moment an animation starts. */
export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia(QUERY).matches;
}

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * prefers-reduced-motion as React state. Motion's own useReducedMotion reads the setting once
 * per mount, so turning it on in the OS mid-visit wouldn't apply until a reload; this updates
 * the moment it changes. False on the server and while hydrating.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, prefersReducedMotion, () => false);
}
