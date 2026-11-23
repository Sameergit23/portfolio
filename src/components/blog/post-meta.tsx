import { Fragment } from "react";
import type { Post } from "@/content/posts";
import { formatDate } from "@/lib/dates";

/** A post's meta line in mono: date · reading time · tags (and "Draft" while developing). */
export function PostMeta({ post }: { post: Post }) {
  const items = [
    <time key="date" dateTime={post.date}>
      {formatDate(post.date)}
    </time>,
    `${post.readingTime} min read`,
    ...post.tags,
  ];

  return (
    <p className="flex flex-wrap gap-x-2 gap-y-1 type-label">
      {items.map((item, index) => (
        <Fragment key={index}>
          {index > 0 && <span aria-hidden="true">·</span>}
          <span>{item}</span>
        </Fragment>
      ))}
      {post.draft && (
        <>
          <span aria-hidden="true">·</span>
          <span className="text-accent">Draft</span>
        </>
      )}
    </p>
  );
}
