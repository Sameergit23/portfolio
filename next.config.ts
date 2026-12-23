import { existsSync } from "node:fs";
import path from "node:path";
import createMDX from "@next/mdx";
import type { NextConfig } from "next";

// Résumé links download public/resume.pdf once it's there; until then they lead to /contact
// instead of a broken download (site.resume in src/content/site.ts). Checked at build time.
const resumeAvailable = existsSync(path.join(process.cwd(), "public", "resume.pdf"));

const nextConfig: NextConfig = {
  env: { RESUME_AVAILABLE: String(resumeAvailable) },
  // next/image serves AVIF where the browser supports it, then WebP, then the original.
  images: { formats: ["image/avif", "image/webp"] },
  cacheComponents: true,
  partialPrefetching: true,
  // Every build reads all its sources again. With this cache on, a deployment reused an old
  // globals.css and Home went live without its portrait styles (scripts/check-css.mjs guards it).
  experimental: { turbopackFileSystemCacheForBuild: false },
  // Earlier main photos (public/sameer.jpg at launch, then public/sameer-akhtar.jpg, and the
  // uncropped cliff photo) lead to today's (src/content/about.ts › portrait), so saved and
  // indexed links still show Sameer.
  redirects: () =>
    ["/sameer.jpg", "/sameer-akhtar.jpg", "/images/about/sameer-akhtar-hills.jpg"].map((source) => ({
      source,
      destination: "/images/about/sameer-akhtar-portrait-hills.jpg",
      permanent: true,
    })),
  // Basic security headers on every response: browsers trust each file's stated type, other
  // sites get only the origin as referrer, and only this site may show its pages in a frame.
  headers: () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ],
    },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      // Plain Markdown imports as a string, bundled at build time: the "Ask about me" chat's
      // facts (src/content/about-me.md). MDX files go through @next/mdx instead.
      "*.md": {
        type: "text",
      },
    },
  },
};

// Case studies (src/content/work) and posts (src/content/blog) are MDX files imported as
// modules, not routed as pages. Each exports its YAML frontmatter as `frontmatter` and its
// `readingTime` in minutes, and its "##" headings as `toc`; fenced code is highlighted at build time. Turbopack needs plugins
// named by string: a package name, or an absolute path for the project's own plugins.
const ownPlugin = (file: string) => path.join(process.cwd(), "src/lib/mdx", file);

const withMDX = createMDX({
  options: {
    remarkPlugins: [
      "remark-frontmatter",
      ["remark-mdx-frontmatter", { name: "frontmatter" }],
      ownPlugin("remark-reading-time.mjs"),
      ownPlugin("remark-toc.mjs"),
    ],
    rehypePlugins: [ownPlugin("rehype-code.mjs")],
  },
});

export default withMDX(nextConfig);
