import type { PostSummary } from "@/components/blog/post-row";
import type { Post } from "@/content/posts";
import { formatDate } from "@/lib/dates";

/** The plain data a post row needs, so client components never import the posts themselves. */
export function toSummary({ slug, title, date, category, readingTime, draft }: Post): PostSummary {
  return { slug, title, date, dateLabel: formatDate(date), category, readingTime, draft };
}
