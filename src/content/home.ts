/** Home page copy. */
export const hero = {
  label: "(01) Index",
  /**
   * The display heading, one entry per line: the breaks drive the line-by-line reveal.
   * The accent full stop is added by the Hero.
   */
  headingLines: ["I build web &", "mobile apps", "end to end"],
  intro:
    "Full-stack developer from Indore, India. Next.js, React Native and Node — from authentication systems to payment flows. Founder and CEO of ByteHUB, where I train and mentor students.",
};

/** Proof strip under the hero. Real facts only (DESIGN.md › Who and what). */
export const proof = [
  { value: "55+", label: "Students taught offline" },
  { value: "ByteHUB", label: "Founder & CEO · EdTech platform" },
  { value: "SIH ’26", label: "Smart India Hackathon" },
  { value: "R&I", label: "Innovation certificate · SAGE University" },
];

/**
 * Section headers on Home. The page numbers them in order (src/app/page.tsx); Core stack and
 * Activity share their headings with About (src/content/stack.ts, src/content/activity.ts).
 */
export const homeSections = {
  work: { title: "Selected work", link: { href: "/work", label: "All projects" } },
  clients: { title: "For clients", link: { href: "/services", label: "All services" } },
};
