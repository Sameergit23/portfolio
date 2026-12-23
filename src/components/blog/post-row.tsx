import { TransitionLink } from "@/components/transition/transition-link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Grid } from "@/components/ui/grid";
import type { BlogCategory } from "@/content/blog-categories";
import { cn } from "@/lib/cn";

/** What a row shows: plain data, so the client-side filter can render rows too. */
export type PostSummary = {
  slug: string;
  title: string;
  /** YYYY-MM-DD, for <time dateTime>. */
  date: string;
  /** "23 Nov 2026". */
  dateLabel: string;
  category: BlogCategory;
  readingTime: number;
  draft: boolean;
};

// The same engaged state as ProjectRow: hover or keyboard focus inverts the row to ink,
// its top rule growing down over it. The
// date and reading time turn paper like the rest of the text (accent text on ink is under
// 4.5:1); only the arrow, an icon that needs 3:1, turns accent.
const ROW_ENGAGED = "wipe wipe-down hover:text-paper has-[:focus-visible]:text-paper";
const TO_PAPER = "transition-colors group-hover:text-paper group-has-[:focus-visible]:text-paper";
const TO_ACCENT = "group-hover:text-accent group-has-[:focus-visible]:text-accent";

type PostRowProps = {
  post: PostSummary;
  /** The title's heading level: h2 straight under the page's h1, h3 under a section title. */
  headingAs?: "h2" | "h3";
};

/**
 * An article in a list (/blog, Home, "Read next"): date | title | category | reading time →, laid
 * on the page grid. On phones the date and reading time share the top line, then the title, then
 * the category. The whole row links to the article.
 */
export function PostRow({ post, headingAs: Heading = "h2" }: PostRowProps) {
  return (
    <article
      className={cn(
        // The negative margin lets the inverted background bleed past the grid edges.
        "group relative -mx-2 px-2 transition-colors md:-mx-4 md:px-4",
        ROW_ENGAGED,
      )}
    >
      <Grid className="items-baseline gap-y-3 border-t border-ink py-6">
        <p className={cn("col-span-2 row-start-1 type-label", TO_PAPER)}>
          <time dateTime={post.date}>{post.dateLabel}</time>
        </p>
        <Heading className="col-span-4 row-start-2 type-h3 text-balance md:col-span-4 md:col-start-3 md:row-start-1 lg:col-span-6">
          {/* The ::after layer stretches the link over the row and carries the focus ring. */}
          <TransitionLink
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-hidden focus-visible:after:focus-ring"
          >
            {post.title}
          </TransitionLink>
        </Heading>
        <p
          className={cn(
            "col-span-4 row-start-3 type-label text-muted md:col-span-4 md:col-start-3 md:row-start-2 lg:col-span-3 lg:col-start-9 lg:row-start-1",
            TO_PAPER,
          )}
        >
          {post.category}
          {post.draft && " · Draft"}
        </p>
        <p className="col-span-2 col-start-3 row-start-1 flex items-center justify-end gap-2 type-label md:col-start-7 lg:col-span-1 lg:col-start-12">
          <span className={TO_PAPER}>
            {post.readingTime} min<span className="sr-only"> read</span>
          </span>
          {/* Slides 4px right as well; with reduced motion it only changes colour. */}
          <ArrowIcon
            className={cn(
              "transition-[color,translate] motion-safe:group-hover:translate-x-1 motion-safe:group-has-[:focus-visible]:translate-x-1",
              TO_ACCENT,
            )}
          />
        </p>
      </Grid>
    </article>
  );
}
