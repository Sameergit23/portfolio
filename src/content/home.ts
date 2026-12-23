/** Home page copy. Real facts only (CLAUDE.md). */
export const hero = {
  /**
   * The display heading. The line breaks drive the line-by-line reveal; the Hero adds the
   * accent full stop after each part.
   */
  name: "I’m Sameer Akhtar",
  pitch: "I turn ideas into scalable digital products",
  intro:
    "Founder & CEO of ByteHUB and full-stack developer based in Indore, India. I help startups and businesses build websites, applications and AI-powered solutions.",
};

/**
 * The 3D portrait beside the heading (src/components/portrait). The picture is a cutout of the
 * photo Sameer sent, 736 x 978; the paper behind it is that photo's own, in brand red and in its
 * original yellow. How the files were made: docs/HERO_PORTRAIT.md.
 */
export const heroPortrait = {
  src: "/images/home/sameer-akhtar-portrait.webp",
  alt: "Sameer Akhtar in rectangular sunglasses and a light zip-up jacket, a black-and-white portrait with a white outline and two hand-drawn sparkles",
  width: 736,
  height: 978,
  paper: { red: "/images/home/paper-red.webp", original: "/images/home/paper-original.webp" },
  /** The other side of the card. The full stop after the title is drawn in the accent. */
  back: {
    label: "Behind the build",
    title: "It started with an internship",
    text: "Finding the right opportunities inspired me to build ByteHUB, a platform where students can learn practical skills, build real projects and apply for internships.",
    name: "Sameer Akhtar",
    role: "Founder & CEO, ByteHUB",
  },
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
