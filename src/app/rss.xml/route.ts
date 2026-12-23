import { feed } from "@/content/notes";
import { posts } from "@/content/posts";
import { toRfc822 } from "@/lib/dates";
import { getSiteUrl } from "@/lib/site-url";

const escapeXml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/**
 * /rss.xml: an RSS 2.0 feed of the published posts, newest first (drafts only appear while
 * developing). It reads no request data and no clock, so it's prerendered at build time.
 * Links are absolute, so set SITE_URL when deploying (src/lib/site-url.ts).
 */
export function GET() {
  const site = getSiteUrl();

  const items = posts.map((post) => {
    const url = escapeXml(`${site}/blog/${post.slug}`);
    return [
      "    <item>",
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${toRfc822(post.date)}</pubDate>`,
      `      <description>${escapeXml(post.description)}</description>`,
      ...[post.category, ...post.tags].map((tag) => `      <category>${escapeXml(tag)}</category>`),
      "    </item>",
    ].join("\n");
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(feed.title)}</title>`,
    `    <link>${escapeXml(`${site}/blog`)}</link>`,
    `    <description>${escapeXml(feed.description)}</description>`,
    "    <language>en</language>",
    `    <atom:link href="${escapeXml(`${site}/rss.xml`)}" rel="self" type="application/rss+xml"/>`,
    // The newest post's date rather than the build time: reading the clock would make this
    // route render on every request instead of at build time.
    ...(posts[0] ? [`    <lastBuildDate>${toRfc822(posts[0].date)}</lastBuildDate>`] : []),
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
