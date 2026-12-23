import ByteHub, { frontmatter as byteHubFrontmatter } from "./work/bytehub.mdx";
import Hey, { frontmatter as heyFrontmatter } from "./work/hey.mdx";
import NexusAi, { frontmatter as nexusAiFrontmatter } from "./work/nexusai.mdx";
import SaimAus, { frontmatter as saimAusFrontmatter } from "./work/saim-aus.mdx";
import { isFill } from "./fill";
import { projectStatuses, resultKinds, type ProjectStatus, type ResultKind } from "./tags";

/** Frontmatter of a case study: the YAML block at the top of src/content/work/<slug>.mdx. */
export type CaseStudyFrontmatter = {
  title: string;
  oneLine: string;
  role: string;
  year: string;
  stack: string[];
  /** Shown after the status, which leads the list by itself. */
  tags: string[];
  /** Where it stands today (src/content/tags.ts). */
  status: ProjectStatus;
  /** One more sentence about the status, under the links on its page. "" for none. */
  statusNote: string;
  /** The problem it solves, in one sentence. */
  problem: string;
  /** What Sameer did, in one sentence. */
  contribution: string;
  /** The strongest verified result, and what kind of evidence it is. */
  result: { kind: ResultKind; text: string };
  /** What it set out to do, and what Sameer was responsible for: two or three short lines each. */
  goals: string[];
  responsibilities: string[];
  /** Related services: slugs from src/content/services.ts. */
  services: string[];
  /** The project's own address, live or not. "" when it has none. */
  siteUrl: string;
  /** siteUrl while the project is live, otherwise "", so nothing links to a site that's down. */
  liveUrl: string;
  /** "" when the code isn't public. */
  repoUrl: string;
  /** Screenshot in public/, e.g. { src: "/images/work/bytehub/cover.png", alt: "…" }; src "" = placeholder. */
  cover: { src: string; alt: string };
  /**
   * Optional 16:10 silent screen recording that plays over the cover on the case study page:
   * MP4s in public/videos/work/ (smallSrc for phones), what it shows, and how it was made.
   */
  video?: { src: string; smallSrc: string; label: string; caption: string };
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

  const oneOf = <K extends string>(key: string, value: unknown, allowed: Record<K, string>): K =>
    typeof value === "string" && value in allowed
      ? (value as K)
      : fail(`"${key}" must be one of: ${Object.keys(allowed).join(", ")}.`);

  const flag = (key: string): boolean => {
    const value = record[key];
    return typeof value === "boolean" ? value : fail(`"${key}" must be true or false.`);
  };

  const cover = isRecord(record.cover) ? record.cover : fail(`"cover" needs src and alt.`);
  if (typeof cover.src !== "string" || typeof cover.alt !== "string") {
    fail(`"cover.src" and "cover.alt" must be text ("" until there is an image).`);
  }
  if (cover.src && !cover.alt) fail(`"cover.alt" is required once "cover.src" is set.`);

  const film = (): CaseStudyFrontmatter["video"] => {
    if (record.video === undefined) return undefined;
    const video = isRecord(record.video) ? record.video : {};
    const { src, smallSrc, label, caption } = video;
    if (![src, smallSrc, label, caption].every((value) => typeof value === "string" && value)) {
      fail(`"video" needs src, smallSrc, label and caption.`);
    }
    return video as CaseStudyFrontmatter["video"];
  };

  const status = oneOf("status", record.status, projectStatuses);
  const result = isRecord(record.result) ? record.result : fail(`"result" needs kind and text.`);
  if (typeof result.text !== "string" || !result.text) fail(`"result.text" must be text.`);
  const siteUrl = text("siteUrl");

  return {
    title: text("title"),
    oneLine: text("oneLine"),
    role: text("role"),
    year: text("year"),
    stack: list("stack"),
    tags: [projectStatuses[status], ...list("tags")],
    status,
    statusNote: text("statusNote"),
    problem: text("problem"),
    contribution: text("contribution"),
    result: { kind: oneOf("result.kind", result.kind, resultKinds), text: result.text as string },
    goals: list("goals"),
    responsibilities: list("responsibilities"),
    services: list("services"),
    siteUrl,
    liveUrl: status === "live" ? siteUrl : "",
    repoUrl: text("repoUrl"),
    cover: { src: cover.src as string, alt: cover.alt as string },
    video: film(),
    featured: flag("featured"),
  };
}
