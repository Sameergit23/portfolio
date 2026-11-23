import { site } from "@/content/site";

/**
 * The site's public address without a trailing slash, for everything that must be absolute:
 * metadataBase (canonical URLs, share images), the sitemap, robots.txt and the RSS feed.
 * It's site.url (https://sameerakhtar.com) unless SITE_URL overrides it, e.g. for a test run.
 */
export function getSiteUrl(): string {
  return (process.env.SITE_URL?.trim() || site.url).replace(/\/+$/, "");
}
