export type Service = {
  /** Stable id: the anchor of the service's block on /services, e.g. /services#web-apps. */
  slug: string;
  name: string;
  /** One sentence, shown on Home and as the first sentence on /services. */
  summary: string;
  /** The second sentence of the /services description. */
  detail: string;
  /** Three kinds of project it suits (/services › Good for). */
  goodFor: string[];
  /** Main tools, shown as tags. */
  tools: string[];
};

// Everything here restates the stack in DESIGN.md (src/content/stack.ts), plus Cashfree, which
// takes live payments in ByteHUB. Edit freely: Home › For clients and /services › What I do
// both read from here.
// On /services the services are lettered A, B, C in this order.
export const services: Service[] = [
  {
    slug: "web-apps",
    name: "Web apps",
    summary: "Web apps, dashboards and SaaS front ends, built with Next.js and TypeScript.",
    detail: "Every screen works from phone to desktop, and the app goes live on your domain.",
    goodFor: [
      "SaaS products and MVPs",
      "Dashboards and admin panels",
      "Platforms with accounts and payments",
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    slug: "mobile-apps",
    name: "Mobile apps",
    summary: "Android and iOS apps from one React Native codebase.",
    detail: "Both platforms share the same code, so new features reach Android and iOS together.",
    goodFor: [
      "Launching on Android and iOS at once",
      "A companion app for your web product",
      "Booking and ordering apps",
    ],
    tools: ["React Native", "TypeScript"],
  },
  {
    slug: "backend-payments",
    name: "Backend & payments",
    summary:
      "APIs, authentication and real-time features on Node.js, with Stripe, Razorpay or Cashfree for payments.",
    detail: "Your data lives in MongoDB or PostgreSQL, whichever fits the product.",
    goodFor: [
      "Sign-up, login and user roles",
      "Payments for Indian and global customers",
      "Chat, notifications and live updates",
    ],
    tools: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Stripe", "Razorpay", "Cashfree"],
  },
];

/** /services page copy. */
export const servicesPage = {
  /** The page's title in search results and on share cards: his name, then what the page offers. */
  searchTitle: "Web & mobile app development — Sameer Akhtar, Indore",
  intro:
    "I build web apps, mobile apps and the backend that runs them — for startups, small businesses and founders.",
  /** Section titles in page order. The page numbers them, skipping Proof while it's hidden. */
  sections: {
    whatIDo: "What I do",
    howWeWork: "How we work",
    proof: "Proof",
    pricing: "Pricing note",
  },
  ctaHeading: "Have a project in mind?",
};

export type WorkStep = {
  title: string;
  text: string;
};

/** /services › How we work, in order. */
export const workSteps: WorkStep[] = [
  { title: "Call", text: "We agree on scope." },
  { title: "Plan", text: "Timeline and fixed quote." },
  { title: "Build", text: "Weekly demos." },
  { title: "Launch", text: "Deploy and handover." },
];

/** /services › Pricing note. */
export const pricing = {
  note: "Every project gets a fixed quote after a free 20-minute call.",
  /** Optional, e.g. "Web apps from …". Set it to "" to hide the line. */
  startingPrice: "",
};
