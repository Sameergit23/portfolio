import { Fragment, type ReactNode } from "react";
import type { Post } from "@/content/posts";
import { formatDate } from "@/lib/dates";

/** An article's meta line in mono: category · date · updated · reading time (and "Draft" while developing). */
export function PostMeta({ post }: { post: Post }) {
  const items: ReactNode[] = [
    post.category,
    <time key="date" dateTime={post.date}>
      {formatDate(post.date)}
    </time>,
    post.updated && (
      <>
        Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
      </>
    ),
    `${post.readingTime} min read`,
    post.draft && <span className="text-accent">Draft</span>,
  ].filter(Boolean);

  return (
    <p className="flex flex-wrap gap-x-2 gap-y-1 type-label">
      {items.map((item, index) => (
        <Fragment key={index}>
          {index > 0 && <span aria-hidden="true">·</span>}
          <span>{item}</span>
        </Fragment>
      ))}
    </p>
  );
}
