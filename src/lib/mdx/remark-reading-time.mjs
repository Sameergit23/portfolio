// Build-time MDX plugin (loaded by @next/mdx from next.config.ts, in Node, not in the app).
//
// Adds `export const readingTime = <minutes>` to every MDX file: the words in its text and
// code at 230 a minute, rounded up, at least 1. Computing it here keeps it in the bundle, so
// nothing has to read src/content from disk while the site runs.

const WORDS_PER_MINUTE = 230;

/** Node types that never reach the reader: frontmatter, imports/exports and {expressions}. */
const SKIPPED = new Set(["yaml", "toml", "mdxjsEsm", "mdxFlowExpression", "mdxTextExpression"]);
const WORDY = new Set(["text", "inlineCode", "code"]);

function countWords(node) {
  if (SKIPPED.has(node.type)) return 0;
  if (WORDY.has(node.type)) return node.value.split(/\s+/).filter(Boolean).length;
  return (node.children ?? []).reduce((total, child) => total + countWords(child), 0);
}

/** `export const readingTime = minutes;` as the ESTree program MDX compiles from. */
function exportNode(minutes) {
  return {
    type: "mdxjsEsm",
    value: `export const readingTime = ${minutes};`,
    data: {
      estree: {
        type: "Program",
        sourceType: "module",
        body: [
          {
            type: "ExportNamedDeclaration",
            specifiers: [],
            source: null,
            attributes: [],
            declaration: {
              type: "VariableDeclaration",
              kind: "const",
              declarations: [
                {
                  type: "VariableDeclarator",
                  id: { type: "Identifier", name: "readingTime" },
                  init: { type: "Literal", value: minutes, raw: String(minutes) },
                },
              ],
            },
          },
        ],
      },
    },
  };
}

export default function remarkReadingTime() {
  return (tree) => {
    const minutes = Math.max(1, Math.ceil(countWords(tree) / WORDS_PER_MINUTE));
    tree.children.push(exportNode(minutes));
  };
}
