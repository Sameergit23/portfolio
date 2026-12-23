export type Testimonial = {
  /** Their own words, about two lines. Never write or polish one yourself (CLAUDE.md). */
  quote: string;
  /** Full name, with their permission. */
  name: string;
  /** Job title, e.g. "Founder". */
  role: string;
  company?: string;
  /** What the project was, e.g. "Website". */
  category?: string;
  /** A square photo in public/images/clients/, with their permission. */
  photo?: string;
  /** A link to their recorded testimonial. */
  videoUrl?: string;
  /** Where a visitor can check it: an Upwork review, a LinkedIn recommendation. */
  verifyUrl?: string;
};

/**
 * Quotes for Home and /services. Both sections hide themselves (and the ones after them
 * renumber) while this list is empty. When a real quote comes in, add it word for word:
 * { quote: "…", name: "…", role: "…", company: "…", verifyUrl: "https://…" }.
 */
export const testimonials: Testimonial[] = [];
