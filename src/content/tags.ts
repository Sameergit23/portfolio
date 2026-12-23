/**
 * The project tag that renders filled (ink) — DESIGN.md › Components › Tag.
 * Kept apart from projects.ts so client components can import it without the MDX content.
 */
export const LIVE_PRODUCT_TAG = "Live product";

/**
 * Where a project stands, from `status` in its frontmatter. The label leads the project's tags,
 * so every card, row and page says the same. Only "live" shows a "Live site" link.
 */
export const projectStatuses = {
  live: LIVE_PRODUCT_TAG,
  /** Launched, but its site is down for now: the case study stands in for it. */
  offline: "Launched 2026",
  "open-source": "Open source",
  "in-progress": "In progress",
  prototype: "Prototype",
} as const;

export type ProjectStatus = keyof typeof projectStatuses;

/** What kind of evidence a project's result is, so a demo never reads like a customer result. */
export const resultKinds = {
  production: "Production result",
  tested: "Tested result",
  prototype: "Prototype demo",
  progress: "Progress so far",
} as const;

export type ResultKind = keyof typeof resultKinds;
