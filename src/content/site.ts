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
  /** His first job title, in the hero, the structured data and share cards. */
  headline: "Founder & CEO of ByteHUB",
  /** Who he is in three labels: the line above Home's heading. */
  identity: ["Founder & CEO of ByteHUB", "Full-stack developer", "Product builder"],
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

/** Main navigation: links in the top bar from 1024px, giant numbered links in the menu below that. */
export const navigation: readonly NavItem[] = [
  { number: "01", label: "Home", href: "/" },
  { number: "02", label: "Work", href: "/work" },
  { number: "03", label: "About", href: "/about" },
  { number: "04", label: "Services", href: "/services" },
  { number: "05", label: "Blog", href: "/blog" },
  { number: "06", label: "Contact", href: "/contact" },
];

/**
 * Pages whose own red button already starts a project: Home and /services end with <ProjectCta />
 * just above the footer, and /contact is the project form (the footer's button would link
 * back to it). The footer leaves out its red "Start a project" on these, so only one primary
 * button shows per screen.
 */
export const pagesWithOwnCta: readonly string[] = ["/", "/services", "/contact"];

/** The navigation entry for a section, e.g. getSection("/work") → 02 Work. */
export function getSection(href: string): NavItem {
  const section = navigation.find((item) => item.href === href);
  if (!section) throw new Error(`No navigation entry for "${href}".`);
  return section;
}
