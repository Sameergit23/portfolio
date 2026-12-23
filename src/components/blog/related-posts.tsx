import { Container } from "@/components/ui/container";
import { articlePage } from "@/content/notes";
import type { Post } from "@/content/posts";
import { toSummary } from "@/lib/post-summary";
import { PostRow } from "./post-row";

/** "Read next": the closest articles, as /blog rows. Nothing while there are none. */
export function RelatedPosts({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;

  return (
    <Container as="section" aria-labelledby="read-next" className="pb-section">
      <h2 id="read-next" className="mb-4 type-label text-muted">
        {articlePage.related}
      </h2>
      <ul className="border-b border-ink">
        {posts.map((post) => (
          <li key={post.slug}>
            <PostRow post={toSummary(post)} headingAs="h3" />
          </li>
        ))}
      </ul>
    </Container>
  );
}
