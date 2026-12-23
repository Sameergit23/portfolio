import { z } from "zod";
import * as aiAgents from "./blog/five-agent-ai-system-nexusai.mdx";
import * as bcaToFounder from "./blog/bca-student-to-startup-founder.mdx";
import * as beforeYouBuild from "./blog/before-building-a-web-application.mdx";
import * as howIBuiltByteHub from "./blog/how-i-built-bytehub-as-a-student-founder.mdx";
import * as howIBuiltSaimAus from "./blog/how-i-built-saim-aus.mdx";
import * as realTimeLessons from "./blog/lessons-from-real-time-chat-features.mdx";
import * as socketIoMessaging from "./blog/real-time-messaging-app-with-socket-io.mdx";
import * as teachingStudents from "./blog/what-i-learned-teaching-55-students.mdx";
import { blogCategories } from "./blog-categories";
import { getProject, type Project } from "./projects";
import { getServices } from "./services";

// Every post, in any order: the lists sort by date. To add one, write
// src/content/blog/<slug>.mdx, import it above and list it here.
const sources = [
  { slug: "how-i-built-saim-aus", mdx: howIBuiltSaimAus },
  { slug: "how-i-built-bytehub-as-a-student-founder", mdx: howIBuiltByteHub },
  { slug: "real-time-messaging-app-with-socket-io", mdx: socketIoMessaging },
  { slug: "five-agent-ai-system-nexusai", mdx: aiAgents },
  { slug: "what-i-learned-teaching-55-students", mdx: teachingStudents },
  { slug: "bca-student-to-startup-founder", mdx: bcaToFounder },
  { slug: "lessons-from-real-time-chat-features", mdx: realTimeLessons },
  { slug: "before-building-a-web-application", mdx: beforeYouBuild },
];

/** The YAML block at the top of src/content/blog/<slug>.mdx. */
const frontmatterSchema = z.object({
  title: z.string().trim().min(1),
  /** One sentence: under the title, in search results and in the RSS feed. */
  description: z.string().trim().min(1).max(170),
  /** YYYY-MM-DD: the day it was published. */
  date: z.iso.date(),
  /** YYYY-MM-DD: the last change a reader would notice. Leave it out until there is one. */
  updated: z.iso.date().optional(),
  category: z.enum(blogCategories),
  tags: z.array(z.string().trim().min(1)),
  /** The project it's about, by its /work slug: its cover becomes the featured image. */
  project: z.string().trim().min(1),
  /** Slugs from src/content/services.ts, linked at the end. */
  services: z.array(z.string().trim().min(1)).max(3),
  /** Drafts show in `next dev` only. */
  draft: z.boolean(),
});

export type TocEntry = { id: string; text: string };

export type Post = Omit<z.infer<typeof frontmatterSchema>, "project"> & {
  /** The MDX file name, used in /blog/[slug]. */
  slug: string;
  project: Project;
  /** Minutes, counted at build time (src/lib/mdx/remark-reading-time.mjs). */
  readingTime: number;
  /** Its "##" headings (src/lib/mdx/remark-toc.mjs). */
  toc: TocEntry[];
};

type PostModule = (typeof sources)[number]["mdx"];
type PostContent = PostModule["default"];

function parsePost(slug: string, { frontmatter, readingTime, toc }: PostModule): Post {
  const result = frontmatterSchema.safeParse(frontmatter);
  if (!result.success) {
    throw new Error(`src/content/blog/${slug}.mdx frontmatter:\n${z.prettifyError(result.error)}`);
  }
  const project = getProject(result.data.project);
  if (!project) throw new Error(`src/content/blog/${slug}.mdx: no project "${result.data.project}".`);
  // Throws on a service that doesn't exist, so a typo stops the build.
  getServices(result.data.services);
  return { ...result.data, project, slug, readingTime, toc };
}

const newestFirst = (a: Post, b: Post) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title);

const allPosts = sources.map(({ slug, mdx }) => parsePost(slug, mdx)).sort(newestFirst);

/** Drafts are listed while developing and left out of production builds. */
const showDrafts = process.env.NODE_ENV !== "production";

/** The posts this build shows, newest first: /blog, the RSS feed, the sitemap, the palette. */
export const posts = allPosts.filter((post) => showDrafts || !post.draft);

/** The posts that aren't drafts, newest first, in any build: what Home lists. */
export const publishedPosts = allPosts.filter((post) => !post.draft);

/** The categories with a listed post, in their own order: the filter on /blog. */
export const postCategories = blogCategories.filter((category) =>
  posts.some((post) => post.category === category),
);

/**
 * generateStaticParams for /blog/[slug] and its share image: every listed post is built ahead.
 * Cache Components needs at least one param, so while every post is a draft a stand-in slug
 * keeps the build valid; the page renders the 404 page for it, like any unknown slug.
 */
export function postStaticParams(): { slug: string }[] {
  return posts.length > 0 ? posts.map(({ slug }) => ({ slug })) : [{ slug: "__no-posts__" }];
}

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

/** The post body (the MDX below the frontmatter), for listed posts only. */
export function getPostContent(slug: string): PostContent | undefined {
  if (!getPost(slug)) return undefined;
  return sources.find((source) => source.slug === slug)?.mdx.default;
}

/** How many related posts an article ends with. */
const RELATED = 3;

/** The listed posts closest to this one: the same project counts most, then the category, then tags. */
export function getRelatedPosts(post: Post): Post[] {
  const score = (other: Post) =>
    (other.project.slug === post.project.slug ? 3 : 0) +
    (other.category === post.category ? 2 : 0) +
    other.tags.filter((tag) => post.tags.includes(tag)).length;
  return posts
    .filter(({ slug }) => slug !== post.slug)
    .map((other) => ({ other, points: score(other) }))
    .sort((a, b) => b.points - a.points || newestFirst(a.other, b.other))
    .slice(0, RELATED)
    .map(({ other }) => other);
}
