import type { CSSProperties } from "react";

/**
 * Motion tokens (DESIGN.md › Motion). Every Motion animation takes its timing from here. The
 * CSS-driven parts (hover transitions and the on-load heading reveal) use the matching custom
 * properties in src/app/globals.css, so change the two together.
 */

/** The one easing curve: precise, never bouncy. CSS: --ease-standard. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Durations, in seconds. */
export const DURATION = {
  /** Hover and colour changes. CSS: --default-transition-duration. */
  fast: 0.2,
  /**
   * Hovers that draw or slide: button and row fills, underlines, the theme block, the arrow. The
   * easing covers 97% of the way in the first half, so they read as 200ms. CSS: --duration-draw.
   */
  draw: 0.4,
  /** Heading lines, the menu slide, proof stats. CSS: --duration-base. */
  base: 0.6,
  /** Grid lines drawing; the whole page wipe. */
  slow: 0.9,
  /** prefers-reduced-motion: effects become opacity fades this long. CSS: --duration-reduced. */
  reduced: 0.15,
} as const;

/** Delays between the items of a sequence, in seconds. */
export const STAGGER = {
  /** Heading lines. CSS: --stagger-line. */
  line: 0.08,
  /** Menu links. */
  menuLink: 0.06,
  /** Case study stack rows. CSS: --stagger-item. */
  item: 0.06,
  /** Hero grid lines. */
  gridLine: 0.04,
  /** Proof stats. */
  stat: 0.08,
  /** Steps that tell a story one after another: Flow, MessageDemo, Exchange. */
  step: 0.6,
} as const;

/** The menu links start rising this long after the panel starts sliding down, in seconds. */
export const MENU_LINKS_DELAY = 0.15;

/** How far items rise as they fade in, in px. */
export const RISE = 24;

/** Server-rendered starting style for items that fade and rise in, so they never flash first. */
export const RISE_FROM: CSSProperties = { opacity: 0, transform: `translateY(${RISE}px)` };

/** Starting styles for lines that draw in (RiseInView `data-motion="draw"`), from either end. */
export const DRAW_FROM_LEFT: CSSProperties = { transform: "scaleX(0)", transformOrigin: "left" };
export const DRAW_FROM_RIGHT: CSSProperties = { transform: "scaleX(0)", transformOrigin: "right" };

/** Things reveal once they're 10% clear of the bottom of the viewport. */
export const IN_VIEW_MARGIN = "0px 0px -10% 0px";

/** Stories wait until they're well inside the viewport, so they aren't missed. */
export const STORY_MARGIN = "0px 0px -25% 0px";
