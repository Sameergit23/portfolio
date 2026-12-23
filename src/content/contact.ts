/** /contact page copy. Facts come from DESIGN.md and the brief; anything unknown is a [FILL]. */
export const contactPage = {
  heading: "Let’s talk",
  /** The page's title in search results and on share cards: his name, then what the page offers. */
  searchTitle: "Contact Sameer Akhtar — Fresher roles & freelance projects",
  description: "Get in touch with Sameer Akhtar about a fresher role or a freelance project.",
  hiring: {
    label: "For recruiters",
    heading: "Hiring?",
    line: "Full-stack developer, graduating with a BCA from SAGE University in January 2027.",
    availability: "Open to fresher roles in Delhi NCR, Indore, Bangalore or remote.",
  },
  project: {
    label: "For clients",
    heading: "Start a project",
    optional: "Optional, but it helps me answer properly",
    budgetHint: "Only to understand the scale. It isn’t a price.",
    privacy:
      "I use your details only to reply to you. They’re emailed to me and not stored on this website.",
  },
  /** Replaces the form once a message is sent. */
  success: {
    heading: "Message sent",
    text: "Thanks. I’ll read it and reply within 24 hours.",
  },
};

export { projectTypes } from "./services";

/**
 * Budget ranges, to sort enquiries: they aren't prices, and the field is optional. Edit the list
 * freely; the server only accepts the values written here.
 */
export const budgets = [
  "Under ₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "₹1,00,000+",
  "Let’s discuss",
] as const;

export const timelines = ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"] as const;

export const sources = ["Google search", "LinkedIn", "GitHub", "Instagram", "Someone told me", "Other"] as const;
