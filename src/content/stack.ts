export type StackItem = {
  name: string;
  /** What it's used for, in one line. */
  use: string;
};

/** The core stack section's heading, shared by Home and About; each page sets its own number. */
export const stackHeading = { title: "Core stack", note: "depth over a logo wall" };

/** Core stack, in display order (Home › 03 and About › 02 Core stack). */
export const stack: StackItem[] = [
  { name: "Next.js + TypeScript", use: "Web apps, dashboards and SaaS front ends" },
  { name: "React Native", use: "Android and iOS apps from one codebase" },
  { name: "Node.js + Express", use: "APIs, authentication and real-time features" },
  { name: "MongoDB · PostgreSQL", use: "Data models for products that grow" },
  { name: "Stripe · Razorpay", use: "Payments for Indian and global customers" },
];
