import { FILL } from "./fill";

/**
 * About page copy and data. Facts come from DESIGN.md › Who and what; anything unknown is a
 * [FILL]. The intro paragraphs and the Outside code text are prose, so they live in
 * ./about/intro.mdx and ./about/outside-code.mdx.
 */
export const about = {
  description:
    "Sameer Akhtar is a full-stack developer from Indore, India, a BCA student at SAGE University and the founder of ByteHUB.",
  /**
   * Shown once this file exists in public/; until then the page shows a "Photo" slot.
   * The slot is 4:5 and crops anything taller; `focus: "top"` keeps the top (the head) in
   * frame. Rebuild after changing the file.
   */
  portrait: {
    src: "/sameer.jpg",
    alt: "Illustrated portrait of Sameer Akhtar",
    focus: "top" as "center" | "top",
  },
};

/**
 * Section titles on About. The page numbers them in order (src/app/about/page.tsx); Core stack
 * and Activity share their headings with Home.
 */
export const aboutSections = {
  timeline: { title: "Timeline" },
  recognition: { title: "Recognition" },
  outsideCode: { title: "Outside code" },
};

export type TimelineEntry = {
  /** A year (or month and year), or FILL until it's known. */
  year: string;
  event: string;
};

/**
 * About › 01 Timeline, newest first. The rows follow the order the items were given in;
 * once the [FILL] years are in, check the order still holds.
 */
export const timeline: TimelineEntry[] = [
  { year: "Jan 2027", event: "Graduating with a BCA from SAGE University" },
  { year: "2026", event: "Smart India Hackathon 2026" },
  { year: FILL, event: "Research & Innovation Certificate from the CMD of SAGE University" },
  { year: FILL, event: "Founded ByteHUB" },
  { year: "2024", event: "Freelance web development on Upwork" },
  { year: FILL, event: "Started BCA at SAGE University" },
];

export type RecognitionItem = {
  title: string;
  /** Who gave it, or your part in it. */
  detail: string;
};

/** About › Recognition. */
export const recognition: RecognitionItem[] = [
  { title: "Research & Innovation Certificate", detail: "From the CMD of SAGE University" },
  { title: "Smart India Hackathon 2026", detail: "Participant" },
  { title: "Hackathon competitions", detail: "[FILL: the competitions’ names]" },
];
