// Shared by the build-time MDX plugins beside it.

/** A plain JSON value (string, number, array or object) as an ESTree expression. */
function toExpression(value) {
  if (Array.isArray(value)) return { type: "ArrayExpression", elements: value.map(toExpression) };
  if (value && typeof value === "object") {
    return {
      type: "ObjectExpression",
      properties: Object.entries(value).map(([key, item]) => ({
        type: "Property",
        kind: "init",
        method: false,
        shorthand: false,
        computed: false,
        key: { type: "Literal", value: key, raw: JSON.stringify(key) },
        value: toExpression(item),
      })),
    };
  }
  return { type: "Literal", value, raw: JSON.stringify(value) };
}

/** `export const <name> = <value>;` as the MDX node (with its ESTree) that MDX compiles from. */
export function exportConst(name, value) {
  return {
    type: "mdxjsEsm",
    value: `export const ${name} = ${JSON.stringify(value)};`,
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
                  id: { type: "Identifier", name },
                  init: toExpression(value),
                },
              ],
            },
          },
        ],
      },
    },
  };
}
