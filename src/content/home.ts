/** Home page copy. Real facts only (CLAUDE.md). */
export const hero = {
  /**
   * The display heading. The line breaks drive the line-by-line reveal; the Hero adds the
   * accent full stop after each part.
   */
  name: "I’m Sameer Akhtar",
  pitch: "I build digital products that solve real problems",
  intro:
    "Full-stack developer in Indore, India, and founder of ByteHUB. I build web apps, mobile apps, backends and AI features for businesses and founders.",
};

/** Professional highlights under the hero, each one checkable. */
export const highlights = [
  { value: "55+", label: "Students taught offline" },
  { value: "ByteHUB", label: "Founder & CEO" },
  { value: "SIH ’26", label: "Smart India Hackathon" },
  { value: "R&I", label: "Research & Innovation Certificate" },
  { value: "MIT", label: "Open-source auth service, Saim-AUS" },
];

/** Section headers on Home. The page numbers them in order (src/app/page.tsx). */
export const homeSections = {
  work: { title: "Featured projects", link: { href: "/work", label: "All projects" } },
  clients: { title: "Client work", link: { href: "/work#client-work", label: "Details" } },
  testimonials: { title: "What clients say" },
  services: { title: "Services", link: { href: "/services", label: "All services" } },
  process: { title: "How we work" },
  achievements: { title: "Achievements", link: { href: "/about#gallery", label: "Gallery" } },
  articles: { title: "Writing", link: { href: "/blog", label: "All articles" } },
  questions: { title: "Questions", link: { href: "/about#questions", label: "More answers" } },
  contact: {
    title: "Start here",
    text: "Tell me what you want to build. I reply within 24 hours.",
  },
};
