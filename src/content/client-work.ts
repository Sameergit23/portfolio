/**
 * Freelance work for clients: Home › Client work and /work#client-work.
 *
 * To add a project, copy an entry and fill in what's true. Optional fields left out simply don't
 * show, so a card never has an empty heading. `published: false` keeps an entry off the site
 * until its facts are confirmed; docs/REQUIRED_ASSETS.md lists what each one still needs.
 * Screenshots must hold no real patient, resident or customer details.
 */
export type ClientProject = {
  slug: string;
  name: string;
  /** e.g. "Dental clinic". */
  industry: string;
  /** Where the client is, only as precisely as they agreed to. */
  client: string;
  year: string;
  /** How the work came about, e.g. "Freelance, on Upwork". */
  channel: string;
  /** What the client needed, in one sentence. */
  requirement: string;
  /** What I built, in one sentence. */
  solution: string;
  /** Short facts about what it includes. */
  includes: string[];
  challenge?: string;
  process?: string[];
  stack?: string[];
  /** Screenshots in public/images/clients/<slug>/. `before` and `after` go together. */
  images?: {
    desktop?: ClientImage;
    mobile?: ClientImage;
    before?: ClientImage;
    after?: ClientImage;
  };
  /** A measured or client-confirmed result. */
  outcome?: string;
  /** The client's own words, with their permission. */
  feedback?: { quote: string; name: string; role: string };
  /** Slugs from src/content/services.ts. */
  services: string[];
  published: boolean;
};

export type ClientImage = { src: string; alt: string; width: number; height: number };

const clientProjects: ClientProject[] = [
  // Both from the published résumé (public/resume.pdf): Web Developer, Upwork, 05/2024–12/2024.
  {
    slug: "dentist-website",
    name: "Dentist website",
    industry: "Healthcare",
    client: "International client",
    year: "2024",
    channel: "Freelance, on Upwork",
    requirement: "A dental clinic needed a clear website for its patients.",
    solution: "I built a responsive site that shows its services, clinic details and contact information.",
    includes: ["Dental services", "Clinic details", "Contact information"],
    services: ["websites"],
    published: true,
  },
  {
    slug: "nursing-home-management-system",
    name: "Nursing home management system",
    industry: "Healthcare",
    client: "Nursing home",
    year: "2024",
    channel: "Freelance, on Upwork",
    requirement: "A nursing home needed one place for its residents’ records and history.",
    solution: "I built a central system to manage and track them, so staff can find records more easily.",
    includes: ["Resident records", "Resident history", "One central system"],
    services: ["web-apps"],
    published: true,
  },
  // No facts on file yet: the client, year, work done and proof all need confirming.
  {
    slug: "restaurant-website",
    name: "Restaurant website",
    industry: "Restaurants",
    client: "[FILL: which restaurant, and may it be named?]",
    year: "[FILL]",
    channel: "[FILL]",
    requirement: "[FILL: what the restaurant needed]",
    solution: "[FILL: what was built]",
    includes: [],
    services: ["websites"],
    published: false,
  },
];

/** Entries ready for the site. A leftover [FILL] keeps one hidden even when it's published. */
export const publishedClientWork = clientProjects.filter(
  (project) => project.published && !JSON.stringify(project).includes("[FILL"),
);
