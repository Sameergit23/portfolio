"use client";

import { useState } from "react";
import { FilterToggle } from "@/components/ui/filter-toggle";
import { Grid } from "@/components/ui/grid";
import type { BlogCategory } from "@/content/blog-categories";
import { PostRow, type PostSummary } from "./post-row";

type PostBrowserProps = {
  /** Newest first. */
  posts: PostSummary[];
  /** The categories those posts are in. */
  categories: readonly BlogCategory[];
};

/**
 * The /blog table with its category filter: "All" and one toggle per category that has an
 * article (none while there's only one category). A status line tells screen readers how many
 * articles are showing after each change.
 */
export function PostBrowser({ posts, categories }: PostBrowserProps) {
  const [category, setCategory] = useState<BlogCategory | null>(null);
  const [changed, setChanged] = useState(false);
  const shown = category ? posts.filter((post) => post.category === category) : posts;

  const select = (next: BlogCategory | null) => {
    setCategory(next);
    setChanged(true);
  };

  return (
    <>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter by category" className="mb-12 flex flex-wrap gap-2">
          <FilterToggle pressed={category === null} onClick={() => select(null)}>
            All
          </FilterToggle>
          {categories.map((item) => (
            <FilterToggle key={item} pressed={category === item} onClick={() => select(item)}>
              {item}
            </FilterToggle>
          ))}
        </div>
      )}
      {/* Empty until the first change, so it isn't read out on page load. */}
      <p aria-live="polite" className="sr-only">
        {changed ? `Showing ${shown.length} of ${posts.length} articles` : ""}
      </p>

      {/* Column labels; each row carries the same text, so they're hidden from screen readers. */}
      <Grid aria-hidden="true" className="hidden pb-3 type-label text-muted lg:grid">
        <span className="col-span-2">Date</span>
        <span className="col-span-6">Title</span>
        <span className="col-span-3">Category</span>
        <span className="text-right">Read</span>
      </Grid>
      <ul className="border-b border-ink">
        {shown.map((post) => (
          <li key={post.slug}>
            <PostRow post={post} />
          </li>
        ))}
      </ul>
    </>
  );
}
