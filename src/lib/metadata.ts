import type { Metadata } from "next";
import { feed } from "@/content/notes";
import { site } from "@/content/site";

/** The default title: Home's, and the fallback for any page without its own. A search for his name shows it. */
export const SITE_TITLE = `${site.name} | Full-Stack Developer & ByteHUB Founder`;

/** Home's search description: who Sameer is, where, and what a visitor can do here. */
export const SITE_DESCRIPTION = `${site.name} is a full-stack developer in ${site.location.city} and founder of ByteHUB. Explore his web apps, open-source tools and AI projects, or discuss a project.`;

/** The alt text of the default share image (src/app/opengraph-image.tsx), which shows Sameer's photo. */
export const DEFAULT_SHARE_ALT = `${site.name} — ${site.role}, ${site.location.city}, beside his photo`;

/**
 * The default share image for pages without their own. A page's openGraph replaces the root
 * layout's, which drops the image from src/app/opengraph-image.tsx, so pages name it here.
 * Case studies and posts have their own opengraph-image files, which win over this.
 */
const DEFAULT_SHARE_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: DEFAULT_SHARE_ALT };

/** Lets feed readers find /rss.xml from any page. */
export const FEED_LINK = { "application/rss+xml": [{ url: "/rss.xml", title: feed.title }] };

type PageMetadata = {
  /** The page's own title; the root layout's template adds " — Sameer Akhtar". Omit on Home. */
  title?: string;
  /** The whole title, used as is in place of `title` and the template, e.g. "About Sameer Akhtar — …". */
  searchTitle?: string;
  description: string;
  /** The canonical path, e.g. "/work/saim-aus". metadataBase makes it absolute. */
  path: string;
  /** Case studies and posts are articles. */
  article?: { publishedTime?: string; modifiedTime?: string; section?: string; tags?: string[] };
};

/**
 * Metadata for one page: title, description, canonical URL, Open Graph and Twitter fields.
 * Next.js merges metadata shallowly, so a page that sets openGraph or alternates replaces the
 * layout's; building every page's from here keeps the shared parts (site name, card type,
 * feed link) on all of them. Share images come from the opengraph-image files; pages without
 * their own name the default one (DEFAULT_SHARE_IMAGE).
 */
export function pageMetadata({ title, searchTitle, description, path, article }: PageMetadata): Metadata {
  const fullTitle = searchTitle ?? (title ? `${title} — ${site.name}` : SITE_TITLE);
  const pageTitle = searchTitle !== undefined ? { absolute: searchTitle } : title;
  return {
    ...(pageTitle !== undefined && { title: pageTitle }),
    description,
    alternates: { canonical: path, types: FEED_LINK },
    openGraph: {
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      ...(article ? { type: "article", ...article } : { type: "website", images: [DEFAULT_SHARE_IMAGE] }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(!article && { images: [DEFAULT_SHARE_IMAGE] }),
    },
  };
}
