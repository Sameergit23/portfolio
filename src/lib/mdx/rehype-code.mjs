// Build-time MDX plugin (loaded by @next/mdx from next.config.ts, in Node, not in the app).
//
// Highlights fenced code with Shiki through rehype-pretty-code. The theme's colours are CSS
// variables from globals.css (var(--ink) …), so code follows the site's light and dark themes
// with no second stylesheet: monochrome ink with muted comments, and keywords set apart by
// --code-keyword and --code-keyword-weight (accent in dark mode, heavier ink in light mode,
// where accent on the surface panel would be under 4.5:1). DESIGN.md palette only. The panel
// itself is styled by CodeBlock (src/components/mdx/code.tsx).

import rehypePrettyCode from "rehype-pretty-code";

const KEYWORD = "var(--code-keyword)";
const INK = "var(--ink)";
const MUTED = "var(--muted)";

/** A TextMate theme: the most specific scope wins, and anything unlisted is ink. */
const swissTheme = {
  name: "swiss",
  type: "light",
  colors: {
    "editor.foreground": INK,
    "editor.background": "transparent",
  },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: MUTED } },
    // Words the language reserves: import, export, const, function, return, if, await, class …
    {
      scope: [
        "keyword",
        "storage.type",
        "storage.modifier",
        "keyword.operator.new",
        "keyword.operator.expression",
      ],
      settings: { foreground: KEYWORD },
    },
    // Symbols are not keywords: operators (= + && …), arrows and punctuation stay ink.
    {
      scope: ["keyword.operator", "storage.type.function.arrow", "punctuation"],
      settings: { foreground: INK },
    },
  ],
};

/** Marks keyword tokens with data-keyword, so globals.css can give them their weight. */
const markKeywords = {
  name: "mark-keywords",
  span(node, _line, _col, _lineElement, token) {
    if (token.color === KEYWORD) node.properties["data-keyword"] = "";
  },
};

export default function rehypeCode() {
  return rehypePrettyCode({
    theme: swissTheme,
    transformers: [markKeywords],
    // CodeBlock draws the background and border.
    keepBackground: false,
    // Fences without a language still get the same markup and styling.
    defaultLang: { block: "plaintext" },
  });
}
