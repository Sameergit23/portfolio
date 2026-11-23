import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge, taught the custom tokens from globals.css so it resolves
 * conflicts correctly (e.g. a later type-h3 replaces an earlier type-label).
 */
const twMerge = extendTailwindMerge<"type-scale">({
  extend: {
    theme: {
      spacing: ["page", "section"],
      container: ["site"],
      ease: ["standard"],
    },
    classGroups: {
      "type-scale": [{ type: ["display", "h1", "h2", "h3", "body-lg", "body", "label"] }],
    },
    conflictingClassGroups: {
      "type-scale": ["font-family", "font-size", "font-weight", "leading", "tracking"],
    },
  },
});

/** Join class names conditionally and drop Tailwind classes that a later one overrides. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
