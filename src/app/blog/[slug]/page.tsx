import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCta } from "@/components/blog/post-cta";
import { postComponents } from "@/components/blog/post-components";
import { PostMeta } from "@/components/blog/post-meta";
import { PostNav } from "@/components/blog/post-nav";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { RevealText } from "@/components/ui/reveal-text";
import { JsonLd } from "@/components/seo/json-ld";
import { getAdjacentPosts, getPost, getPostContent, postStaticParams } from "@/content/posts";
import { postJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

type Params = PageProps<"/blog/[slug]">["params"];

// Every listed post is prerendered at build time; other slugs, drafts included in production,
// 404 (see postStaticParams).
export const generateStaticParams = postStaticParams;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  // The share image comes from ./opengraph-image.tsx.
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    article: { publishedTime: post.date, tags: post.tags },
  });
}

// Params are read here, with no <Suspense> around the page: postStaticParams lists every post,
// so the whole post is built into the HTML in reading order. A boundary around this much
// content made React send its fallback first and the post last, in a hidden block a script
// moves into place, so crawlers that don't run JavaScript saw an empty page.
export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  const Content = getPostContent(slug);
  if (!post || !Content) notFound();
  const { previous, next } = getAdjacentPosts(slug);

  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <article>
        <Container as="header" className="pt-12 md:pt-16">
          <PostMeta post={post} />
          <RevealText
            as="h1"
            trigger="load"
            text={post.title}
            className="mt-16 type-h1 text-balance lg:mt-24"
          />
          <Grid className="mt-8">
            <p className="col-span-4 type-body-lg md:col-span-6">{post.description}</p>
          </Grid>
        </Container>
        <Container className="pt-16 pb-section md:pt-24">
          <Grid className="gap-y-6">
            {/* eslint-disable-next-line react-hooks/static-components -- each MDX body is a module-level component; the lookup returns the same one for a slug every time. */}
            <Content components={postComponents} />
          </Grid>
        </Container>
      </article>
      <PostNav previous={previous} next={next} />
      <PostCta />
    </>
  );
}
