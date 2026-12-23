import Image from "next/image";
import { TransitionLink } from "@/components/transition/transition-link";
import { CopyButton } from "@/components/contact/copy-button";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { TextLink } from "@/components/ui/text-link";
import { about } from "@/content/about";
import { articlePage } from "@/content/notes";
import type { Post } from "@/content/posts";
import { site } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";
import { ReadMarker } from "./read-marker";

/** Share pages that take the address in the link, so nothing loads from them until someone clicks. */
function shareLinks(url: string, title: string) {
  const encoded = encodeURIComponent(url);
  return [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}` },
    { label: "X", href: `https://x.com/intent/post?url=${encoded}&text=${encodeURIComponent(title)}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
  ];
}

/** Under an article: who wrote it, with a photo and links, and ways to share it. */
export function PostEnd({ post }: { post: Post }) {
  const url = `${getSiteUrl()}/blog/${post.slug}`;

  return (
    <Container className="pb-section">
      <ReadMarker slug={post.slug} />
      <Grid className="gap-y-10 border-t border-ink pt-6">
        <section aria-labelledby="author" className="col-span-4 flex gap-5 md:col-span-5 lg:col-span-6 lg:col-start-3">
          <Image
            src={about.portrait.src}
            alt=""
            width={96}
            height={120}
            className="h-30 w-24 shrink-0 border border-ink object-cover"
          />
          <div>
            <h2 id="author">
              <span className="block type-label text-muted">{articlePage.author}</span>
              <span className="mt-2 block text-[20px] leading-tight font-semibold">{site.name}</span>
            </h2>
            <p className="mt-2">{articlePage.bio}</p>
            <ul className="mt-1 flex flex-wrap gap-x-5">
              <li>
                <TransitionLink href="/about" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-accent">
                  About me
                </TransitionLink>
              </li>
              {site.social.map(({ label, href }) => (
                <li key={label}>
                  <TextLink href={href} className="inline-flex min-h-11 items-center">
                    {label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section aria-labelledby="share" className="col-span-4 md:col-span-3 lg:col-span-3 lg:col-start-10">
          <h2 id="share" className="type-label text-muted">
            {articlePage.share}
          </h2>
          <ul className="mt-1 mb-2 flex flex-wrap gap-x-5">
            {shareLinks(url, post.title).map(({ label, href }) => (
              <li key={label}>
                <TextLink href={href} className="inline-flex min-h-11 items-center">
                  <span className="sr-only">Share on </span>
                  {label}
                </TextLink>
              </li>
            ))}
          </ul>
          <CopyButton text={url} label="link" showLabel />
        </section>
      </Grid>
    </Container>
  );
}
