import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { postComponents } from "@/components/blog/post-components";
import { PostContents } from "@/components/blog/post-contents";
import { PostEnd } from "@/components/blog/post-end";
import { PostMeta } from "@/components/blog/post-meta";
import { RelatedPosts } from "@/components/blog/related-posts";
import { CtaStrip } from "@/components/sections/cta-strip";
import { RelatedServices } from "@/components/sections/related-services";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { ProjectImage } from "@/components/ui/project-image";
import { RevealText } from "@/components/ui/reveal-text";
import { notesIndex, postCta } from "@/content/notes";
import { getPost, getPostContent, getRelatedPosts, postStaticParams } from "@/content/posts";
import { postJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

type Params = PageProps<"/blog/[slug]">["params"];

// Every listed post is prerendered at build time; other slugs, drafts included in production,
// 404 (see postStaticParams).
export const generateStaticParams = postStaticParams;

// Waiting for the params on a visit to an unlisted slug is on purpose (see the note above the
// page), so Next.js needn't suggest a <Suspense> boundary here while developing.
export const instant = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  // The share image comes from ./opengraph-image.tsx.
  return {
    ...pageMetadata({
      title: post.title,
      description: post.description,
      path: `/blog/${slug}`,
      article: {
        publishedTime: post.date,
        modifiedTime: post.updated ?? post.date,
        section: post.category,
        tags: post.tags,
      },
    }),
    // Drafts never reach a production build; this covers a draft on any other server.
    ...(post.draft && { robots: { index: false, follow: false } }),
  };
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

  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <div aria-hidden="true" className="reading-progress" />
      <article>
        <Container as="header" className="pt-4 md:pt-6">
          <Breadcrumbs trail={[{ label: notesIndex.title, href: "/blog" }]} current={post.title} />
          <div className="mt-6">
            <PostMeta post={post} />
          </div>
          <RevealText as="h1" trigger="load" text={post.title} className="mt-4 type-h1 text-balance" />
          <Grid className="mt-6">
            <p className="col-span-4 type-body-lg md:col-span-6">{post.description}</p>
          </Grid>
          {/* As wide as the text's column and two more from 1024px, so it doesn't push the text away.
              Phones go straight to the text: a cover is hard to read that small, and as the largest
              thing on their first screen it cost 9 points of Lighthouse's mobile score. */}
          <Grid className="mt-10 max-md:hidden">
            <ProjectImage
              project={post.project}
              ratio="16/10"
              sizes="(min-width: 1440px) 888px, (min-width: 1024px) 66vw, (min-width: 768px) 100vw, 1px"
              showNumber={false}
              eager
              className="col-span-full lg:col-span-8 lg:col-start-3"
            />
          </Grid>
        </Container>
        <Container className="pt-12 pb-section">
          <div className="relative">
            <PostContents toc={post.toc} />
            <Grid className="gap-y-6">
              {/* eslint-disable-next-line react-hooks/static-components -- each MDX body is a module-level component; the lookup returns the same one for a slug every time. */}
              <Content components={postComponents} />
            </Grid>
          </div>
        </Container>
      </article>
      <PostEnd post={post} />
      <RelatedServices slugs={post.services} />
      <CtaStrip text={postCta} />
      <RelatedPosts posts={getRelatedPosts(post)} />
    </>
  );
}
