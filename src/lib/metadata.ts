import type { Metadata } from "next";
import { feed } from "@/content/notes";
import { site } from "@/content/site";

/**
 * The default title: Home's, and the fallback for any page without its own. It's what a search
 * for the name shows, e.g. "Sameer Akhtar — Founder & CEO of ByteHUB, Indore".
 */
export const SITE_TITLE = `${site.name} — ${site.headline}, ${site.location.city}`;

/** Home's search description: who Sameer is, in one sentence. */
export const SITE_DESCRIPTION = `${site.name} is the founder and CEO of ByteHUB and a ${site.role.toLowerCase()} from ${site.location.long}.`;

/** Lets feed readers find /rss.xml from any page. */
export const FEED_LINK = { "application/rss+xml": [{ url: "/rss.xml", title: feed.title }] };

type PageMetadata = {
  /** The page's own title; the root layout's template adds " — Sameer Akhtar". Omit on Home. */
  title?: string;
  description: string;
  /** The canonical path, e.g. "/work/saim-aus". metadataBase makes it absolute. */
  path: string;
  /** Case studies and posts are articles. */
  article?: { publishedTime?: string; tags?: string[] };
};

/**
 * Metadata for one page: title, description, canonical URL, Open Graph and Twitter fields.
 * Next.js merges metadata shallowly, so a page that sets openGraph or alternates replaces the
 * layout's; building every page's from here keeps the shared parts (site name, card type,
 * feed link) on all of them. Share images come from the opengraph-image files.
 */
export function pageMetadata({ title, description, path, article }: PageMetadata): Metadata {
  const fullTitle = title ? `${title} — ${site.name}` : SITE_TITLE;
  return {
    ...(title !== undefined && { title }),
    description,
    alternates: { canonical: path, types: FEED_LINK },
    openGraph: {
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      ...(article ? { type: "article", ...article } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
