import { z } from "zod";
import * as howIBuiltSaimAus from "./blog/how-i-built-saim-aus.mdx";

// Every post, in any order: the lists sort by date. To add one, write
// src/content/blog/<slug>.mdx, import it above and list it here.
const sources = [{ slug: "how-i-built-saim-aus", mdx: howIBuiltSaimAus }];

/** The YAML block at the top of src/content/blog/<slug>.mdx. */
const frontmatterSchema = z.object({
  title: z.string().trim().min(1),
  /** One sentence: under the title, in search results and in the RSS feed. */
  description: z.string().trim().min(1),
  /** YYYY-MM-DD. */
  date: z.iso.date(),
  tags: z.array(z.string().trim().min(1)),
  /** Drafts show in `next dev` only. */
  draft: z.boolean(),
});

export type Post = z.infer<typeof frontmatterSchema> & {
  /** The MDX file name, used in /blog/[slug]. */
  slug: string;
  /** Minutes, counted at build time (src/lib/mdx/remark-reading-time.mjs). */
  readingTime: number;
};

type PostContent = (typeof sources)[number]["mdx"]["default"];

function parsePost(slug: string, frontmatter: unknown, readingTime: number): Post {
  const result = frontmatterSchema.safeParse(frontmatter);
  if (!result.success) {
    throw new Error(`src/content/blog/${slug}.mdx frontmatter:\n${z.prettifyError(result.error)}`);
  }
  return { ...result.data, slug, readingTime };
}

const newestFirst = (a: Post, b: Post) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title);

const allPosts = sources
  .map(({ slug, mdx }) => parsePost(slug, mdx.frontmatter, mdx.readingTime))
  .sort(newestFirst);

/** Drafts are listed while developing and left out of production builds. */
const showDrafts = process.env.NODE_ENV !== "production";

/** The posts this build shows, newest first: /blog, the RSS feed, the sitemap, the palette. */
export const posts = allPosts.filter((post) => showDrafts || !post.draft);

/** The newest post that isn't a draft (Home links to it), in any build. */
export const latestPublishedPost: Post | undefined = allPosts.find((post) => !post.draft);

/** Every tag on the listed posts, A–Z: the filter on /blog. */
export const postTags = [...new Set(posts.flatMap((post) => post.tags))].sort((a, b) =>
  a.localeCompare(b),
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

/** The older and newer neighbours of a post, if any: its Previous and Next links. */
export function getAdjacentPosts(slug: string): { previous?: Post; next?: Post } {
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return {};
  return { previous: posts[index + 1], next: posts[index - 1] };
}
