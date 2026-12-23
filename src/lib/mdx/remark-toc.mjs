// Build-time MDX plugin (loaded by @next/mdx from next.config.ts, in Node, not in the app).
//
// Gives every "## Heading" an id made from its words, and adds `export const toc` with each
// heading's id and text: a post's "On this page" list and its links to a section.

import { exportConst } from "./export-const.mjs";

const WORDY = new Set(["text", "inlineCode"]);

function textOf(node) {
  if (WORDY.has(node.type)) return node.value;
  return (node.children ?? []).map(textOf).join("");
}

/** "What’s next?" → "whats-next". */
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function remarkToc() {
  return (tree) => {
    const toc = [];
    for (const node of tree.children) {
      if (node.type !== "heading" || node.depth !== 2) continue;
      const text = textOf(node);
      const base = slugify(text) || "section";
      const repeats = toc.filter(({ id }) => id === base || id.startsWith(`${base}-`)).length;
      const id = repeats === 0 ? base : `${base}-${repeats + 1}`;
      node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id } };
      toc.push({ id, text });
    }
    tree.children.push(exportConst("toc", toc));
  };
}
