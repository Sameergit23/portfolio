import type { MetadataRoute } from "next";
import { posts } from "@/content/posts";
import { completeProjects } from "@/content/projects";
import { navigation } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

/**
 * /sitemap.xml: the six main pages, every finished case study and every published post (with
 * its date). Unfinished case studies (still [FILL] in their frontmatter), drafts and the
 * styleguide are left out. Built with the site.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();

  return [
    ...navigation.map(({ href }) => ({ url: `${site}${href}` })),
    ...completeProjects.map(({ slug }) => ({ url: `${site}/work/${slug}` })),
    ...posts.map(({ slug, date }) => ({ url: `${site}/blog/${slug}`, lastModified: date })),
  ];
}
