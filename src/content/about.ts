/**
 * About page copy and data. Facts come from DESIGN.md › Who and what; anything unknown is a
 * [FILL]. The intro paragraphs and the Outside code text are prose, so they live in
 * ./about/intro.mdx and ./about/outside-code.mdx.
 */
export const about = {
  /** The page's title in search results and on share cards: his name, then what the page offers. */
  searchTitle: "About Sameer Akhtar — Full-stack developer, Indore",
  description:
    "Sameer Akhtar is the founder and CEO of ByteHUB and a full-stack developer from Indore, India, studying for a BCA at SAGE University.",
  /**
   * The main photo: About's intro, the end of articles and the default share card (Home has its
   * own portrait: ./home.ts › heroPortrait). Shown once this file
   * exists in public/; until then the page shows a "Photo" slot. The slot is 4:5 and crops
   * anything taller; `focus: "top"` keeps the top (the head) in frame. This file is already
   * 4:5: a 1000 × 1250 crop around Sameer from the 1500 × 2000 cliff photo he sent. Rebuild
   * after changing the file, and update `width` and `height` to match it: the structured data
   * and the share image (src/lib/og-image.tsx) use them.
   */
  portrait: {
    src: "/images/about/sameer-akhtar-portrait-hills.jpg",
    alt: "Sameer Akhtar in glasses and a black leather jacket, sitting on a cliff edge above layered hills under a pale orange sky",
    focus: "center" as "center" | "top",
    width: 1000,
    height: 1250,
  },
  /**
   * More photos of Sameer, under Outside code. They also go in the sitemap and the structured
   * data, so searches for his name can find them. Keep `width` and `height` in step with the
   * files; the boxes crop to 4:5 from the middle.
   */
  photos: [
    {
      src: "/images/about/sameer-akhtar-profile.jpg",
      alt: "Sameer Akhtar in glasses and a black leather jacket, seen in profile against a hazy, sunlit sky",
      width: 1500,
      height: 2000,
    },
  ],
};

/**
 * Section titles on About. The page numbers them in order (src/app/about/page.tsx); Core stack
 * and Activity share their headings with Home.
 */
export const aboutSections = {
  timeline: { title: "Timeline" },
  recognition: { title: "Recognition" },
  gallery: { title: "Gallery" },
  outsideCode: { title: "Outside code" },
  questions: { title: "Questions" },
};

export type Question = {
  question: string;
  answer: string;
};

/**
 * About › Questions: the answers people (and answer engines) look for, from confirmed facts
 * only. The page also publishes them as schema.org FAQPage data, so keep the two identical by
 * editing only here.
 */
export const questions: Question[] = [
  {
    question: "Are you available for a full-time role?",
    answer:
      "Yes, from January 2027, when I finish my BCA. I’m open to fresher roles in Delhi NCR, Indore, Bangalore or remote.",
  },
  {
    question: "Do you take freelance projects?",
    answer:
      "Yes. I have about 7 hours a day for freelance work: web apps, mobile apps and the backends that run them.",
  },
  {
    question: "How do you price a project?",
    answer:
      "Every project gets a fixed quote after a free 20-minute call. I explain the approach and its benefits first, then we agree the price.",
  },
  {
    question: "What do I get at the end?",
    answer:
      "A working product on your own domain, its code, and a handover that explains how to run it. You see a demo every week on the way there.",
  },
  {
    question: "What do you build with?",
    answer:
      "Next.js and TypeScript for the web, React Native for mobile, Node.js and Express for APIs, MongoDB or PostgreSQL for data, and Stripe, Razorpay or Cashfree for payments.",
  },
  {
    question: "How fast do you reply?",
    answer: "Within 24 hours. The contact page has a form, and my email and links.",
  },
];

/** Home › Questions: what a client asks first, in this order. */
const CLIENT_QUESTIONS = [
  "Do you take freelance projects?",
  "How do you price a project?",
  "What do I get at the end?",
  "How fast do you reply?",
];

export const homeQuestions = CLIENT_QUESTIONS.map((wanted) => {
  const found = questions.find(({ question }) => question === wanted);
  if (!found) throw new Error(`src/content/about.ts has no question "${wanted}".`);
  return found;
});

export type TimelineEntry = {
  /** A year (or month and year), or FILL until it's known. */
  year: string;
  event: string;
};

/** About › 01 Timeline, newest first. */
export const timeline: TimelineEntry[] = [
  { year: "Jan 2027", event: "Graduating with a BCA from SAGE University" },
  { year: "Nov 2026", event: "Launched ByteHUB’s website" },
  { year: "Sep 2026", event: "Released Saim-AUS, an open-source authentication service" },
  { year: "Jun 2026", event: "Lead developer of NexusAI at the FAR AWAY 2026 hackathon" },
  { year: "2026", event: "Smart India Hackathon 2026" },
  { year: "2026", event: "Founded ByteHUB" },
  { year: "2025", event: "Research & Innovation Certificate from the CMD of SAGE University" },
  { year: "2024", event: "Freelance web development on Upwork, May to December" },
  { year: "Jun 2024", event: "Started BCA at SAGE University" },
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
  {
    title: "FAR AWAY 2026",
    detail: "Lead developer of NexusAI, Agentic and Autonomous Systems track",
  },
];
