import type { MetadataRoute } from "next";
import { posts } from "@/content/posts";
import { projects } from "@/content/projects";
import { navigation } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

/**
 * /sitemap.xml: the six main pages, every case study and every published post (with its
 * date). Drafts and the styleguide are left out. Built with the site.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();

  return [
    ...navigation.map(({ href }) => ({ url: `${site}${href}` })),
    ...projects.map(({ slug }) => ({ url: `${site}/work/${slug}` })),
    ...posts.map(({ slug, date }) => ({ url: `${site}/blog/${slug}`, lastModified: date })),
  ];
}
