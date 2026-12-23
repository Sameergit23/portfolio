import type { PalettePost, PaletteProject } from "@/components/command/command-palette";
import { formatDate } from "@/lib/dates";
import { posts } from "./posts";
import { projects } from "./projects";

/** How many of the newest posts the command palette lists. */
const LATEST_POSTS = 5;

/**
 * What the command palette lists, trimmed to what it shows. Built on the server (the root
 * layout) so the MDX that projects.ts and posts.ts import never reaches the browser.
 */
export function getCommandData(): { projects: PaletteProject[]; posts: PalettePost[] } {
  return {
    projects: projects.map(({ slug, no, title, oneLine, tags }) => ({ slug, no, title, oneLine, tags })),
    // Drafts are already left out of production builds (src/content/posts.ts).
    posts: posts
      .slice(0, LATEST_POSTS)
      .map(({ slug, title, date, category, tags }) => ({
        slug,
        title,
        date: formatDate(date),
        tags: [category, ...tags],
      })),
  };
}
