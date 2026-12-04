/** GitHub username: the profile link and the Activity section's contribution grid. */
const githubUsername = "Sameergit23";

type ResumeLink = {
  href: string;
  download: boolean;
  /** down: a download. right: a page. */
  arrow: "down" | "right";
  /** Read after "Résumé" by screen readers. */
  srSuffix: string;
};

/**
 * Every résumé link. They download public/resume.pdf once the file exists, and lead to
 * /contact until then (next.config.ts checks when the site is built).
 */
const resume: ResumeLink =
  process.env.RESUME_AVAILABLE === "true"
    ? { href: "/resume.pdf", download: true, arrow: "down", srSuffix: " (PDF)" }
    : { href: "/contact", download: false, arrow: "right", srSuffix: "" };

/** Site-wide facts and links (DESIGN.md › Who and what, Layout and navigation). */
export const site = {
  githubUsername,
  name: "Sameer Akhtar",
  role: "Full-stack developer",
  /** How search results introduce Sameer: the Home title, search description and job title data. */
  headline: "Founder & CEO of ByteHUB",
  /** The live address: canonical URLs, share images, the sitemap and the feed. */
  url: "https://sameerakhtar.com",
  location: {
    city: "Indore",
    countryCode: "IN",
    short: "Indore, IN",
    long: "Indore, India",
    timeZone: "Asia/Kolkata",
    timeZoneLabel: "IST",
  },
  availability: "Open to fresher roles & freelance",
  /** BCA at SAGE University, finishing January 2027 (DESIGN.md). */
  university: "SAGE University",
  /** Placeholder address from DESIGN.md: replace before launch. */
  email: "hello@sameerakhtar.com",
  resume,
  social: [
    { label: "GitHub", href: `https://github.com/${githubUsername}` },
    { label: "LinkedIn", href: "https://linkedin.com/in/saim23" },
  ],
  copyrightYear: 2026,
} as const;

export type NavItem = {
  number: string;
  label: string;
  href: string;
};

/** Main navigation in menu order; the numbers double as each section's index. */
export const navigation: readonly NavItem[] = [
  { number: "01", label: "Home", href: "/" },
  { number: "02", label: "Work", href: "/work" },
  { number: "03", label: "About", href: "/about" },
  { number: "04", label: "Services", href: "/services" },
  { number: "05", label: "Contact", href: "/contact" },
  { number: "06", label: "Blog", href: "/blog" },
];

/**
 * Pages whose own red button already starts a project: /services ends with <ProjectCta />
 * just above the footer, and /contact is the project form (the footer's button would link
 * back to it). The footer leaves out its red "Start a project" on these, so only one primary
 * button shows per screen.
 */
export const pagesWithOwnCta: readonly string[] = ["/services", "/contact"];

/** The navigation entry for a section, e.g. getSection("/work") → 02 Work. */
export function getSection(href: string): NavItem {
  const section = navigation.find((item) => item.href === href);
  if (!section) throw new Error(`No navigation entry for "${href}".`);
  return section;
}
