export type Testimonial = {
  /** Their own words, about two lines. Never write or polish one yourself (CLAUDE.md). */
  quote: string;
  name: string;
  /** Role and company, e.g. "Founder, Company". */
  role: string;
};

/**
 * Quotes for /services › Proof: room for 2–3 cards. The section hides itself (and the
 * sections after it renumber) while this list is empty, so delete the [FILL] card if no
 * quote has come in yet.
 */
export const testimonials: Testimonial[] = [
  {
    quote: "[FILL: ask a 2024 Upwork client or a ByteHUB intern for a 2-line quote]",
    name: "[FILL: their name]",
    role: "[FILL: their role and company]",
  },
];
