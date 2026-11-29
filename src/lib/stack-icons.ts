import {
  siDocker,
  siExpress,
  siFastify,
  siJsonwebtokens,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siRazorpay,
  siReact,
  siRender,
  siStripe,
  siSupabase,
  siTypescript,
  siVitest,
  type SimpleIcon,
} from "simple-icons";

/**
 * Logos for technology names (case-study `stack` lists and the Core stack section), from Simple
 * Icons (CC0; each mark belongs to its owner). Keys are the names in lower case. A name with no
 * entry here shows a letter badge instead, so add a line when a new name has a Simple Icons logo.
 */
const ICONS: Record<string, SimpleIcon> = {
  docker: siDocker,
  express: siExpress,
  fastify: siFastify,
  jwt: siJsonwebtokens,
  mongodb: siMongodb,
  "next.js": siNextdotjs,
  "node.js": siNodedotjs,
  postgresql: siPostgresql,
  prisma: siPrisma,
  razorpay: siRazorpay,
  react: siReact,
  "react native": siReact,
  render: siRender,
  stripe: siStripe,
  supabase: siSupabase,
  typescript: siTypescript,
  vitest: siVitest,
};

/** The logo for a technology name such as "Next.js", or undefined when there isn't one. */
export function stackIcon(name: string): SimpleIcon | undefined {
  return ICONS[name.trim().toLowerCase()];
}

/** The technologies in a combined name: "Next.js + TypeScript" and "MongoDB · PostgreSQL" give two. */
export function stackParts(name: string): string[] {
  return name
    .split(/\s+[+·]\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
}
