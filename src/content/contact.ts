/** /contact page copy. Facts come from DESIGN.md and the brief; anything unknown is a [FILL]. */
export const contactPage = {
  heading: "Let’s talk",
  description: "Get in touch with Sameer Akhtar about a fresher role or a freelance project.",
  hiring: {
    label: "For recruiters",
    heading: "Hiring?",
    line: "Full-stack developer, graduating with a BCA from SAGE University in January 2027.",
    availability: "Open to fresher roles in Delhi NCR, Indore, Bangalore or remote.",
  },
  project: {
    label: "For clients",
    heading: "Have a project?",
  },
  /** Replaces the form once a message is sent. */
  success: {
    heading: "Message sent",
    text: "Thanks — I’ll reply within 24 hours.",
    note: "[FILL: change if needed]",
  },
};

/** The form's project types (required). The server only accepts these values. */
export const projectTypes = ["Web app", "Mobile app", "Backend & payments", "Other"] as const;

/**
 * The form's budget ranges (optional). Set your own ranges and currency, e.g. "Under ₹50,000"
 * or "$1,000–$3,000". The server only accepts these values.
 */
export const budgetRanges = [
  "[FILL: smallest range]",
  "[FILL: middle range]",
  "[FILL: largest range]",
  "Not sure yet",
] as const;
