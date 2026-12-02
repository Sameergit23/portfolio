import ByteHub, { frontmatter as byteHubFrontmatter } from "./work/bytehub.mdx";
import Hey, { frontmatter as heyFrontmatter } from "./work/hey.mdx";
import NexusAi, { frontmatter as nexusAiFrontmatter } from "./work/nexusai.mdx";
import SaimAus, { frontmatter as saimAusFrontmatter } from "./work/saim-aus.mdx";
import { isFill } from "./fill";

/** Frontmatter of a case study: the YAML block at the top of src/content/work/<slug>.mdx. */
export type CaseStudyFrontmatter = {
  title: string;
  oneLine: string;
  role: string;
  year: string;
  stack: string[];
  tags: string[];
  /** "" when there is no live site. */
  liveUrl: string;
  /** "" when the code isn't public. */
  repoUrl: string;
  /** Screenshot in public/, e.g. { src: "/images/work/bytehub/cover.png", alt: "…" }; src "" = placeholder. */
  cover: { src: string; alt: string };
  featured: boolean;
};

export type Project = CaseStudyFrontmatter & {
  /** The MDX file name, used in /work/[slug]. */
  slug: string;
  /** Display index from the order below, e.g. "01". */
  no: string;
};

type CaseStudyContent = typeof ByteHub;

// Display order. To add a project: write src/content/work/<slug>.mdx, import it above, list it here.
const sources: { slug: string; frontmatter: unknown; Content: CaseStudyContent }[] = [
  { slug: "bytehub", frontmatter: byteHubFrontmatter, Content: ByteHub },
  { slug: "saim-aus", frontmatter: saimAusFrontmatter, Content: SaimAus },
  { slug: "hey", frontmatter: heyFrontmatter, Content: Hey },
  { slug: "nexusai", frontmatter: nexusAiFrontmatter, Content: NexusAi },
];

export const projects: Project[] = sources.map(({ slug, frontmatter }, index) => ({
  ...parseFrontmatter(slug, frontmatter),
  slug,
  no: String(index + 1).padStart(2, "0"),
}));

export const featuredProjects = projects.filter((project) => project.featured);

/**
 * True once a case study's frontmatter has no [FILL] left. Unfinished ones stay on the site
 * but are kept out of search engines (noindex), the sitemap, structured data and llms.txt.
 */
export function isComplete(project: Project): boolean {
  const { title, oneLine, role, year, stack, liveUrl, repoUrl } = project;
  return ![title, oneLine, role, year, liveUrl, repoUrl, ...stack].some(isFill);
}

/** Case studies ready for search engines and AI assistants, in display order. */
export const completeProjects = projects.filter(isComplete);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** The case study body (the MDX below the frontmatter) for a project. */
export function getProjectContent(slug: string): CaseStudyContent | undefined {
  return sources.find((source) => source.slug === slug)?.Content;
}

/** The project after this one, wrapping from the last back to the first. */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

// ─── Frontmatter check ─────────────────────────────────────────────────────────────────
// A wrong or missing field fails the build with the file and field named.

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseFrontmatter(slug: string, data: unknown): CaseStudyFrontmatter {
  function fail(message: string): never {
    throw new Error(`src/content/work/${slug}.mdx frontmatter: ${message}`);
  }

  const record = isRecord(data) ? data : fail("missing. Add a YAML block between --- lines.");

  const text = (key: string): string => {
    const value = record[key];
    return typeof value === "string"
      ? value
      : fail(`"${key}" must be text. Quote values that start with [, like "[FILL: …]".`);
  };

  const list = (key: string): string[] => {
    const value = record[key];
    return Array.isArray(value) && value.every((item) => typeof item === "string")
      ? value
      : fail(`"${key}" must be a list of text values.`);
  };

  const flag = (key: string): boolean => {
    const value = record[key];
    return typeof value === "boolean" ? value : fail(`"${key}" must be true or false.`);
  };

  const cover = isRecord(record.cover) ? record.cover : fail(`"cover" needs src and alt.`);
  if (typeof cover.src !== "string" || typeof cover.alt !== "string") {
    fail(`"cover.src" and "cover.alt" must be text ("" until there is an image).`);
  }
  if (cover.src && !cover.alt) fail(`"cover.alt" is required once "cover.src" is set.`);

  return {
    title: text("title"),
    oneLine: text("oneLine"),
    role: text("role"),
    year: text("year"),
    stack: list("stack"),
    tags: list("tags"),
    liveUrl: text("liveUrl"),
    repoUrl: text("repoUrl"),
    cover: { src: cover.src as string, alt: cover.alt as string },
    featured: flag("featured"),
  };
}
