import { Grid } from "@/components/ui/grid";
import { TextLink } from "@/components/ui/text-link";
import type { Post } from "@/content/posts";
import { formatDate } from "@/lib/dates";

/** Home, under Selected work: the newest published post on one ruled line. */
export function LatestNote({ post }: { post: Post }) {
  return (
    <Grid className="mt-16 items-baseline gap-y-2 border-t border-ink pt-4">
      <p className="col-span-4 type-label md:col-span-2">Latest note</p>
      <p className="col-span-4 lg:col-span-7">
        <TextLink href={`/blog/${post.slug}`} className="type-h3 text-balance">
          {post.title}
        </TextLink>
      </p>
      <p className="col-span-4 type-label text-muted md:col-span-2 md:text-right lg:col-span-3">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
    </Grid>
  );
}
