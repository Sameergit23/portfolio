import { about, questions } from "@/content/about";
import { workIndex } from "@/content/case-studies";
import { contactPage } from "@/content/contact";
import { hero } from "@/content/home";
import { notesIndex } from "@/content/notes";
import { posts } from "@/content/posts";
import { completeProjects } from "@/content/projects";
import { servicesPage } from "@/content/services";
import { navigation, site } from "@/content/site";
import { chatContext } from "@/lib/chat/context";
import { getSiteUrl } from "@/lib/site-url";

/** One line per main page, from the same copy the page itself uses. */
const PAGE_NOTES: Record<string, string> = {
  "/": hero.intro,
  "/work": workIndex.intro,
  "/about": about.description,
  "/services": servicesPage.intro,
  "/contact": contactPage.description,
  "/blog": notesIndex.description,
};

/**
 * /llms.txt (llmstxt.org): a plain Markdown summary of the site for AI assistants and answer
 * engines: who Sameer is, the main pages, the finished case studies, the posts, the common
 * questions and the facts file the "Ask about me" chat answers from (src/content/about-me.md,
 * without [FILL] lines). Everything comes from src/content, so it never says more than the
 * site. It reads no request data, so it's prerendered at build time.
 */
export function GET() {
  const base = getSiteUrl();
  const link = (label: string, path: string, note?: string) =>
    `- [${label}](${base}${path})${note ? `: ${note}` : ""}`;

  // The facts file opens with "# Sameer Akhtar"; drop it and nest its headings under Facts.
  const facts = chatContext
    .replace(/^# .*\n+/, "")
    .replace(/^## /gm, "### ")
    .trim();

  const lines = [
    `# ${site.name} — ${site.role}, ${site.location.long}`,
    "",
    `> ${about.description}`,
    "",
    "Every fact below comes from the site's own pages. Case studies and posts are written in the first person by Sameer.",
    "",
    "## Pages",
    ...navigation.map(({ label, href }) => link(label, href, PAGE_NOTES[href])),
    "",
    "## Case studies",
    ...completeProjects.map((project) =>
      link(
        project.title,
        `/work/${project.slug}`,
        `${project.oneLine}. ${project.role}, ${project.year}. Built with ${project.stack.join(", ")}.`,
      ),
    ),
    "",
    "## Articles",
    ...(posts.length > 0
      ? posts.map((post) => link(post.title, `/blog/${post.slug}`, `${post.description} (${post.date})`))
      : ["- No articles yet."]),
    "",
    "## Questions",
    ...questions.flatMap(({ question, answer }) => [`- **${question}** ${answer}`]),
    "",
    "## Facts",
    "",
    facts,
    "",
    "## Optional",
    link("RSS feed", "/rss.xml", "every published post"),
    link("Sitemap", "/sitemap.xml"),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
