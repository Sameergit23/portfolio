import type { MetadataRoute } from "next";
import { about } from "@/content/about";
import { posts } from "@/content/posts";
import { completeProjects } from "@/content/projects";
import { navigation } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

/**
 * /sitemap.xml: the six main pages, every finished case study and every published post (with
 * its date). Unfinished case studies (still [FILL] in their frontmatter), drafts and the
 * styleguide are left out. Built with the site.
 *
 * Pages that show a photo list it too (an image sitemap), so Google Images finds the About
 * portrait and the case-study covers: About lists the portrait, each case study its cover.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  const imagesOn = (...srcs: string[]) => {
    const images = srcs.filter(Boolean).map((src) => `${site}${src}`);
    return images.length > 0 ? { images } : {};
  };

  return [
    ...navigation.map(({ href }) => ({
      url: `${site}${href}`,
      ...(href === "/" ? imagesOn(about.portrait.src) : {}),
      ...(href === "/about" ? imagesOn(about.portrait.src, ...about.photos.map(({ src }) => src)) : {}),
    })),
    ...completeProjects.map(({ slug, cover }) => ({
      url: `${site}/work/${slug}`,
      ...imagesOn(cover.src),
    })),
    ...posts.map(({ slug, date }) => ({ url: `${site}/blog/${slug}`, lastModified: date })),
  ];
}
