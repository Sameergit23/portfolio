"use client";

type TokenValueProps = {
  /** A CSS custom property, e.g. "--paper". */
  name: `--${string}`;
};

/** The CSS build shortens colours to 3-digit hex; show them in DESIGN.md's 6-digit uppercase form. */
function formatValue(value: string) {
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(value);
  const hex = short ? `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}` : value;
  return hex.startsWith("#") ? hex.toUpperCase() : hex;
}

/**
 * Prints the resolved value of a CSS custom property where it renders, so a nested
 * data-theme scope shows its own value. Reads the live CSS instead of repeating hex
 * values in code. Client-only because it needs the browser's computed style.
 */
export function TokenValue({ name }: TokenValueProps) {
  return (
    <span
      ref={(node) => {
        if (node) {
          node.textContent = formatValue(getComputedStyle(node).getPropertyValue(name).trim());
        }
      }}
    />
  );
}
