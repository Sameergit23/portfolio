export type Testimonial = {
  /** Their own words, about two lines. Never write or polish one yourself (CLAUDE.md). */
  quote: string;
  name: string;
  /** Role and company, e.g. "Founder, Company". */
  role: string;
};

/**
 * Quotes for /services › Proof: room for 2–3 cards. The section hides itself (and the
 * sections after it renumber) while this list is empty. When a real quote comes in, add it as
 * { quote: "…", name: "…", role: "…" }, word for word.
 */
export const testimonials: Testimonial[] = [];
