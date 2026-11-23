"use client";

import { useState, type ReactNode } from "react";
import { Grid } from "@/components/ui/grid";
import { cn } from "@/lib/cn";
import { PostRow, type PostSummary } from "./post-row";

type PostBrowserProps = {
  /** Newest first. */
  posts: PostSummary[];
  /** Every tag on those posts, A–Z. */
  tags: string[];
};

function TagToggle({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        // DESIGN.md tag type (1px border, mono 11px uppercase) at a 44px touch height.
        "inline-flex h-11 items-center border border-ink px-4 font-mono text-[11px] leading-none font-medium tracking-[0.06em] uppercase underline-offset-4 transition-colors",
        pressed ? "bg-ink text-paper" : "hover:underline",
      )}
    >
      {children}
    </button>
  );
}

/**
 * The /blog table with its tag filter: one toggle button per tag (aria-pressed) above the
 * rows. With none pressed every post shows; pressing tags shows the posts that have any of
 * them. A status line tells screen readers how many posts are showing after each change.
 */
export function PostBrowser({ posts, tags }: PostBrowserProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [changed, setChanged] = useState(false);

  const shown =
    selected.length === 0 ? posts : posts.filter((post) => post.tags.some((tag) => selected.includes(tag)));

  const select = (next: string[]) => {
    setSelected(next);
    setChanged(true);
  };

  const toggle = (tag: string) =>
    select(selected.includes(tag) ? selected.filter((item) => item !== tag) : [...selected, tag]);

  const noun = posts.length === 1 ? "note" : "notes";
  const status =
    shown.length === posts.length
      ? `Showing all ${posts.length} ${noun}`
      : `Showing ${shown.length} of ${posts.length} ${noun}`;

  return (
    <>
      {tags.length > 1 && (
        <div role="group" aria-label="Filter by tag" className="flex flex-wrap gap-2">
          <TagToggle pressed={selected.length === 0} onClick={() => select([])}>
            All
          </TagToggle>
          {tags.map((tag) => (
            <TagToggle key={tag} pressed={selected.includes(tag)} onClick={() => toggle(tag)}>
              {tag}
            </TagToggle>
          ))}
        </div>
      )}
      {/* Empty until the first change, so it isn't read out on page load. */}
      <p aria-live="polite" className="sr-only">
        {changed ? status : ""}
      </p>

      <div className="mt-12">
        {/* Column labels; each row carries the same text, so they're hidden from screen readers. */}
        <Grid aria-hidden="true" className="hidden pb-3 type-label text-muted lg:grid">
          <span className="col-span-2">Date</span>
          <span className="col-span-6">Title</span>
          <span className="col-span-3">Tags</span>
          <span className="text-right">Read</span>
        </Grid>
        <ul className="border-b border-ink">
          {shown.map((post) => (
            <li key={post.slug}>
              <PostRow post={post} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
