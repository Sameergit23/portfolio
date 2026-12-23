import { PostRow } from "@/components/blog/post-row";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { homeSections } from "@/content/home";
import { publishedPosts } from "@/content/posts";
import { toSummary } from "@/lib/post-summary";

/** How many of the newest articles Home lists. */
const LATEST = 3;

/** Home › Writing: the newest published articles as /blog rows. Nothing while none is published. */
export function Articles({ number }: { number: string }) {
  if (publishedPosts.length === 0) return null;
  const { title, link } = homeSections.articles;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} link={link} />
        <ul className="mt-8 border-b border-ink md:mt-12">
          {publishedPosts.slice(0, LATEST).map((post) => (
            <li key={post.slug}>
              <PostRow post={toSummary(post)} headingAs="h3" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
