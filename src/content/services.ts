export type ServiceQuestion = { question: string; answer: string };

export type Service = {
  /** Stable id: the anchor of the service's block on /services, e.g. /services#web-apps. */
  slug: string;
  name: string;
  /** One sentence, shown on Home and beside the name on /services. */
  summary: string;
  /** The problem it solves, in one sentence. */
  problem: string;
  /** Three kinds of project it suits. */
  goodFor: string[];
  /** What the client gets at the end. */
  deliverables: string[];
  /** Main tools, shown as tags. */
  tools: string[];
  /** Existing work that shows it. `note` says what it proves; `href` is left out when it isn't public. */
  proof: { note: string; label?: string; href?: string };
  questions: ServiceQuestion[];
  /** The enquiry form's project type it preselects (src/content/contact.ts). */
  projectType: ProjectType;
};

/** What the enquiry form offers under "Project type". */
export const projectTypes = [
  "Website",
  "Web app or SaaS",
  "Mobile app",
  "Backend or API",
  "Payments",
  "AI features",
  "Something else",
] as const;

export type ProjectType = (typeof projectTypes)[number];

// A service is listed only when finished or public work backs it up (`proof`). On /services
// they're lettered A, B, C in this order; Home shows the names and summaries.
export const services: Service[] = [
  {
    slug: "websites",
    name: "Websites",
    summary: "Fast, responsive websites that explain your business and bring in enquiries.",
    problem: "Customers look you up on a phone, and a slow or unclear site sends them elsewhere.",
    goodFor: ["Clinics and local businesses", "Startups that need a first site", "Personal brands"],
    deliverables: [
      "A responsive site, live on your domain",
      "A contact form that reaches your inbox",
      "Page titles, a sitemap and share images",
    ],
    tools: ["Next.js", "TypeScript", "Tailwind"],
    proof: { note: "A dentist’s website for an international client.", label: "Client work", href: "/work#client-work" },
    questions: [
      {
        question: "Will people find it on Google?",
        answer:
          "I set up what search engines need: titles, a sitemap, structured data and speed. Nobody can promise a position.",
      },
    ],
    projectType: "Website",
  },
  {
    slug: "web-apps",
    name: "Web apps & SaaS",
    summary: "Full-stack web apps, dashboards and SaaS products, built with Next.js and TypeScript.",
    problem: "The work lives in spreadsheets, forms and chats, and nobody sees the whole picture.",
    goodFor: ["SaaS products and MVPs", "Dashboards and admin panels", "Platforms with accounts and payments"],
    deliverables: [
      "The app, live on your domain",
      "Accounts, roles and an admin area",
      "Every screen checked from phone to desktop",
    ],
    tools: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    proof: { note: "ByteHUB: enrolment, payments, applications and certificates in one product.", label: "ByteHUB case study", href: "/work/bytehub" },
    questions: [
      {
        question: "Can we start small?",
        answer: "Yes. We agree on the smallest version that solves the problem, launch it, then add to it.",
      },
    ],
    projectType: "Web app or SaaS",
  },
  {
    slug: "mobile-apps",
    name: "Mobile apps",
    summary: "Android and iOS apps from one React Native codebase.",
    problem: "Two separate apps mean building, and paying for, everything twice.",
    goodFor: ["Launching on Android and iOS at once", "A companion app for your web product", "Booking and ordering apps"],
    deliverables: ["One codebase for both platforms", "An installable build to test on your phone", "The API behind it, if you need one"],
    tools: ["React Native", "Expo", "TypeScript"],
    proof: { note: "A phone version of Hey, my messaging app, is in progress with Expo. Its code isn’t public yet." },
    questions: [
      {
        question: "Do I need an app or a website?",
        answer:
          "Often a responsive web app is enough. An app makes sense when people come back daily, or need the camera, notifications or offline use.",
      },
    ],
    projectType: "Mobile app",
  },
  {
    slug: "backend-apis",
    name: "Backend & APIs",
    summary: "Clear, documented APIs on Node.js, with the right database behind them.",
    problem: "An app that looks finished still fails when its data and rules aren’t solid.",
    goodFor: ["A backend for a new app", "Connecting services you already use", "Replacing a fragile first version"],
    deliverables: ["A documented API", "A database designed for the product", "Automated tests for the parts that matter"],
    tools: ["Node.js", "Express", "MongoDB", "PostgreSQL"],
    proof: { note: "Saim-AUS: 135 automated tests at v1.0.0, with API docs you can read.", label: "Saim-AUS case study", href: "/work/saim-aus" },
    questions: [
      {
        question: "MongoDB or PostgreSQL?",
        answer: "PostgreSQL when records relate to each other or money is involved. MongoDB when their shape keeps changing.",
      },
    ],
    projectType: "Backend or API",
  },
  {
    slug: "authentication",
    name: "Authentication",
    summary: "Sign-up, login, roles and two-factor sign-in, built on proven libraries.",
    problem: "Login is easy to build and easy to get dangerously wrong.",
    goodFor: ["Products with user accounts", "Teams with staff roles", "Apps outgrowing a basic login"],
    deliverables: ["Email verification and password reset", "Roles and permissions", "Two-factor sign-in and account lockout"],
    tools: ["Node.js", "PostgreSQL", "Argon2id", "JWT"],
    proof: { note: "Saim-AUS, my open-source authentication service, under the MIT licence.", label: "Saim-AUS case study", href: "/work/saim-aus" },
    questions: [
      {
        question: "Do you write your own encryption?",
        answer: "No. Passwords, tokens and codes go through established libraries. I never hand-roll security code.",
      },
    ],
    projectType: "Backend or API",
  },
  {
    slug: "payments",
    name: "Payment integration",
    summary: "Checkout with Cashfree, Razorpay or Stripe that works on phones too.",
    problem: "A payment that fails, or gets charged twice, costs you a customer.",
    goodFor: ["Course and event bookings", "Online stores", "SaaS subscriptions"],
    deliverables: ["Checkout tested on real phones", "Payments confirmed by signed updates", "Protection from duplicate orders"],
    tools: ["Cashfree", "Razorpay", "Stripe", "Node.js"],
    proof: { note: "ByteHUB’s Cashfree checkout, and how I fixed it on phones.", label: "ByteHUB case study", href: "/work/bytehub" },
    questions: [
      {
        question: "Do card details touch my server?",
        answer: "No. Customers pay on the provider’s own page, and your server only receives a signed result.",
      },
    ],
    projectType: "Payments",
  },
  {
    slug: "real-time",
    name: "Real-time features",
    summary: "Chat, live updates and online status, built with Socket.IO.",
    problem: "People expect to see changes as they happen, without refreshing the page.",
    goodFor: ["Chat inside your product", "Live dashboards", "Notifications"],
    deliverables: ["Live events between your users", "History saved in a database", "Online and typing status that clears itself"],
    tools: ["Socket.IO", "Node.js", "Redis", "PostgreSQL"],
    proof: { note: "Hey, a messaging app in progress, with open code.", label: "Hey case study", href: "/work/hey" },
    questions: [
      {
        question: "What if a phone loses its connection?",
        answer: "Messages are saved before they’re sent on, so they’re there when the person comes back.",
      },
    ],
    projectType: "Web app or SaaS",
  },
  {
    slug: "ai-features",
    name: "AI features",
    summary: "AI agents and assistants that do a job inside your product.",
    problem: "Most AI tools answer questions. They don’t finish the work.",
    goodFor: ["Assistants that answer from your own facts", "Multi-step work an agent can run", "A first AI feature to test"],
    deliverables: ["The feature, working in your app", "A fallback for when the AI is down", "Limits on use and cost"],
    tools: ["Python", "FastAPI", "Claude API", "Gemini"],
    proof: { note: "NexusAI: five agents that plan, act and report from one goal.", label: "NexusAI case study", href: "/work/nexusai" },
    questions: [
      {
        question: "What happens when the AI gets it wrong?",
        answer: "It works from fixed tools and facts, and falls back to plain steps when a model fails.",
      },
    ],
    projectType: "AI features",
  },
  {
    slug: "performance",
    name: "Speed & maintenance",
    summary: "Making an existing site faster, easier to use and safe to keep running.",
    problem: "Sites get slower and out of date with every change nobody measures.",
    goodFor: ["Slow or outdated sites", "Accessibility fixes", "Updates and small changes"],
    deliverables: ["A measured before and after", "The fixes, live", "Updated dependencies"],
    tools: ["Lighthouse", "Next.js", "TypeScript"],
    proof: { note: "This site: test it yourself with Google’s PageSpeed Insights." },
    questions: [
      {
        question: "Can you work on a site you didn’t build?",
        answer: "Yes, if I can see the code. I measure it first, then tell you what’s worth fixing.",
      },
    ],
    projectType: "Something else",
  },
];

/** Services by slug, in the order asked for. A wrong slug fails the build. */
export function getServices(slugs: readonly string[]): Service[] {
  return slugs.map((slug) => {
    const service = services.find((item) => item.slug === slug);
    if (!service) throw new Error(`src/content/services.ts has no service "${slug}".`);
    return service;
  });
}

/** /services page copy. */
export const servicesPage = {
  /** The page's title in search results and on share cards: his name, then what the page offers. */
  searchTitle: "Freelance full-stack developer in Indore — Sameer Akhtar",
  description:
    "Websites, web apps, mobile apps, APIs, payments and AI features by Sameer Akhtar, a freelance full-stack developer in Indore working with clients in India and abroad.",
  intro:
    "I build websites, web apps, mobile apps and the backends that run them, for businesses and founders in Indore, across India and abroad.",
  /** Section titles in page order. The page numbers them, skipping Proof while it's hidden. */
  sections: {
    whatIDo: "What I do",
    howWeWork: "How we work",
    proof: "What clients say",
    pricing: "Pricing",
  },
  ctaHeading: "Have a project in mind?",
};

export type WorkStep = {
  title: string;
  text: string;
  /** What the client has in hand at the end of the step. */
  youGet: string;
};

/** How a project runs, in order: Home and /services. */
export const workSteps: WorkStep[] = [
  { title: "Discovery call", text: "A free 20-minute call about the problem and the goal.", youGet: "A clear next step" },
  { title: "Plan", text: "We agree on what’s in, what’s out and when.", youGet: "A timeline and a fixed quote" },
  { title: "Design", text: "The screens and the flow, before any code.", youGet: "Layouts to approve" },
  { title: "Build", text: "Small, working pieces, one after another.", youGet: "A demo every week" },
  { title: "Test & launch", text: "Checked on phones and desktops, then deployed.", youGet: "Your product, live" },
  { title: "Support", text: "Handover, then fixes and changes when you need them.", youGet: "The code and how to run it" },
];

/** /services › Pricing. */
export const pricing = {
  note: "Every project gets a fixed quote after a free 20-minute call.",
  /** Optional, e.g. "Web apps from …". Set it to "" to hide the line. */
  startingPrice: "",
};
