/** Marks content that isn't known yet (CLAUDE.md: never invent facts). Replace every [FILL]. */
export const FILL = "[FILL]";

/** True for a "[FILL]" or "[FILL: …]" placeholder that still needs real content. */
export function isFill(value: string): boolean {
  return value.startsWith("[FILL");
}
