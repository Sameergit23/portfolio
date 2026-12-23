/** Copy for the /work index. */
export const workIndex = {
  label: "Projects",
  /** The page's title in search results and on share cards: his name, then what the page offers. */
  searchTitle: "Projects & case studies — Sameer Akhtar",
  intro:
    "Each project opens a case study: the problem, how I built it, what was hard, and what I would change.",
};

/** The line that closes every case study. */
export const caseStudyCta = "Have a similar project in mind? Let’s discuss how we can build it.";

/**
 * The sections every case study has, in order. In the MDX files each one starts with a
 * "## <title>" heading; the page numbers it from this list.
 */
export const caseStudySections = [
  { number: "01", title: "The problem" },
  { number: "02", title: "My approach" },
  { number: "03", title: "Architecture" },
  { number: "04", title: "Hard parts and how I solved them" },
  { number: "05", title: "Result" },
  { number: "06", title: "What I’d do differently" },
] as const;

export type CaseStudySection = (typeof caseStudySections)[number];

const normalise = (text: string) => text.trim().replace(/’/g, "'").toLowerCase();

/** The section an MDX heading names. Straight and curly apostrophes both match. */
export function getCaseStudySection(heading: string): CaseStudySection | undefined {
  const key = normalise(heading);
  return caseStudySections.find((section) => normalise(section.title) === key);
}
