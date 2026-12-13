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
    heading: "Have a project?",
  },
  /** Replaces the form once a message is sent. */
  success: {
    heading: "Message sent",
    text: "Thanks — I’ll reply within 24 hours.",
  },
};

/**
 * The form's project types (required). The server only accepts these values. The form has no
 * budget field on purpose: price is discussed after the call (/services › Pricing note).
 */
export const projectTypes = ["Web app", "Mobile app", "Backend & payments", "Other"] as const;
