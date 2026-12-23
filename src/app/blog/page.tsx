import type { Metadata } from "next";
import { PostBrowser } from "@/components/blog/post-browser";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { RevealText } from "@/components/ui/reveal-text";
import { TextLink } from "@/components/ui/text-link";
import { notesIndex } from "@/content/notes";
import { postCategories, posts } from "@/content/posts";
import { blogJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { toSummary } from "@/lib/post-summary";

export const metadata: Metadata = pageMetadata({
  searchTitle: notesIndex.searchTitle,
  description: notesIndex.description,
  path: "/blog",
});

export default function BlogPage() {
  const count = String(posts.length).padStart(2, "0");

  return (
    <>
      <JsonLd data={blogJsonLd(posts)} />
      <Container className="pt-8 pb-section md:pt-10">
        <div className="flex items-baseline justify-between gap-4">
          <p className="type-label">
            ({count}) {notesIndex.label}
          </p>
          {/* The ::after pads the hit area to 44px tall without moving the heading below. */}
          <TextLink
            href="/rss.xml"
            className="relative type-label after:absolute after:inset-x-0 after:-inset-y-3.5"
          >
            RSS feed
          </TextLink>
        </div>
        <RevealText
          as="h1"
          trigger="load"
          text={notesIndex.title}
          accentStop
          className="mt-8 type-display lg:mt-10"
        />
        <Grid className="mt-8">
          <p className="col-span-4 type-body-lg md:col-span-6">{notesIndex.intro}</p>
        </Grid>
      </Container>
      <Container className="pb-section">
        {posts.length > 0 ? (
          <PostBrowser posts={posts.map(toSummary)} categories={postCategories} />
        ) : (
          <p className="border-y border-ink py-6 type-body-lg text-muted">{notesIndex.empty}</p>
        )}
      </Container>
    </>
  );
}
