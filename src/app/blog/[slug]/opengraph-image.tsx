import { notesIndex } from "@/content/notes";
import { getPost, postStaticParams } from "@/content/posts";
import { site } from "@/content/site";
import { formatDate } from "@/lib/dates";
import { OG_CONTENT_TYPE, OG_SIZE, shareImage } from "@/lib/og-image";

// Each post's share image, built with the site: its category, date, title and description.
export const alt = `Article by ${site.name}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export const generateStaticParams = postStaticParams;

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  return shareImage({
    label: post ? `${post.category} · ${formatDate(post.date)}` : notesIndex.title,
    title: post?.title ?? notesIndex.title,
    subtitle: post?.description ?? notesIndex.intro,
  });
}
