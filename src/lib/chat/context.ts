import "server-only";
// A plain string, bundled when the site is built (the *.md rule in next.config.ts), so
// nothing reads the file at run time.
import aboutMe from "@/content/about-me.md";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { stack } from "@/content/stack";

/**
 * The facts the chat may use, as one string: src/content/about-me.md without its comment and
 * without any line that still contains [FILL], so unknowns stay unknown instead of reaching
 * the model as placeholder text.
 */
export const chatContext = aboutMe
  .replace(/<!--[\s\S]*?-->/g, "")
  .split("\n")
  .filter((line) => !line.includes("[FILL"))
  .join("\n")
  .replace(/\n{3,}/g, "\n\n")
  .trim();

// about-me.md restates src/content by hand. Fail the build if it falls behind, so the chat
// never misses a project, service or stack item the site shows.
const missing = [
  ...projects.map(({ title }) => title),
  ...services.map(({ name }) => name),
  ...stack.map(({ name }) => name),
].filter((name) => !chatContext.includes(name));

if (missing.length > 0) {
  throw new Error(
    `src/content/about-me.md is missing ${missing.map((name) => `"${name}"`).join(", ")}. ` +
      "Add them so the Ask about me chat knows what the site shows.",
  );
}
