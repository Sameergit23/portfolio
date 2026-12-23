// Adds the exports every MDX module gets from the plugins in next.config.ts:
// - `frontmatter` (remark-mdx-frontmatter): checked at runtime in src/content/projects.ts and
//   src/content/posts.ts, so it starts as unknown.
// - `readingTime` (src/lib/mdx/remark-reading-time.mjs): minutes, at least 1.
// - `toc` (src/lib/mdx/remark-toc.mjs): the "##" headings, each with its id on the page.
// This file must stay a script (no top-level import/export) so it extends @types/mdx.
declare module "*.mdx" {
  export const frontmatter: unknown;
  export const readingTime: number;
  export const toc: { id: string; text: string }[];
}
