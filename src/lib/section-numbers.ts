/**
 * Section numbers in page order: "01", "02", … (DESIGN.md: sections are numbered in mono).
 * Pass `false` for a section that isn't shown, such as Activity without data: it gets no
 * number and the sections after it close up.
 *
 *   const n = sectionNumbers(["stack", hasActivity && "activity", "clients"]);
 */
export function sectionNumbers<const K extends string>(
  sections: readonly (K | false)[],
): Record<K, string> {
  const shown = sections.filter((section): section is K => section !== false);
  return Object.fromEntries(
    shown.map((section, index) => [section, String(index + 1).padStart(2, "0")]),
  ) as Record<K, string>;
}
