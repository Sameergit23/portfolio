#!/usr/bin/env node
/**
 * Contrast check for the colour tokens (DESIGN.md › Colour tokens), in both themes.
 *
 * Reads the token values from src/app/globals.css, so it always tests the real colours. Every
 * pair the site uses for text must reach 4.5:1 (CLAUDE.md, WCAG AA); pairs used only for icons,
 * rules, borders and focus rings must reach 3:1 (WCAG 1.4.11). Exits with 1 if any fails.
 * When a component starts putting text on a new pair, add it to TEXT below.
 *
 *   npm run check:contrast
 */
import { readFileSync } from "node:fs";
import process from "node:process";

const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");

/** The `--token: #hex` declarations in the block that opens with `selector`. */
function readTokens(selector) {
  const start = css.indexOf(selector);
  if (start === -1) throw new Error(`No ${selector} block in src/app/globals.css`);
  const block = css.slice(start, css.indexOf("}", start));
  const pairs = [...block.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{6})\b/gi)];
  return Object.fromEntries(pairs.map(([, name, hex]) => [name, hex.toUpperCase()]));
}

const THEMES = {
  light: readTokens('[data-theme="light"] {'),
  dark: readTokens('[data-theme="dark"] {'),
};

// The pre-hydration fallback for a dark OS must repeat the dark values exactly.
const fallback = readTokens(":root:not([data-theme]) {");
const drift = Object.keys(THEMES.dark).filter((name) => fallback[name] !== THEMES.dark[name]);
if (drift.length) {
  console.error(`The dark-OS fallback in globals.css doesn't match [data-theme="dark"]: ${drift.join(", ")}`);
  process.exitCode = 1;
}

// WCAG 2.x relative luminance and contrast ratio.
function channel(value) {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function luminance(hex) {
  const n = Number.parseInt(hex.slice(1), 16);
  return 0.2126 * channel(n >> 16) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}
function ratio(a, b) {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
}

const BOTH = ["light", "dark"];

// Text pairs the site uses: [text token, background token, themes, where].
// The menu overlay always uses the light tokens, so its pairs are the light ones.
const TEXT = [
  ["ink", "paper", BOTH, "body text, headings, outline tags and buttons"],
  ["muted", "paper", BOTH, "descriptions, captions, form hints"],
  ["accent", "paper", BOTH, "section numbers, link hover, full stops; menu: Close on hover"],
  ["paper", "ink", BOTH, "hovered rows, filled tags, button hover, the selected theme part, the light footer"],
  ["ink", "surface", BOTH, "form inputs, code blocks; the footer in dark mode"],
  ["muted", "surface", BOTH, "image placeholder labels"],
  ["paper", "accent", BOTH, "primary buttons (white text in light, #0A0A0A in dark); the menu overlay"],
  ["accent", "surface", ["dark"], "the footer's full stop in dark mode"],
];

// Text pairs that mix the two themes: [[theme, token] text, [theme, token] background, where].
const TEXT_ACROSS_THEMES = [
  [["dark", "accent"], ["light", "ink"], "the footer's full stop in light mode (it takes the dark accent)"],
];

// Icons, rules, borders and focus rings.
const NON_TEXT = [
  ["ink", "paper", BOTH, "1px rules, borders, focus rings"],
  ["ink", "surface", BOTH, "input and code block borders; the dark footer's rules and focus rings"],
  ["accent", "paper", BOTH, "badge square, error marker, invalid input border"],
  ["accent", "ink", BOTH, "the arrow on a hovered project row"],
  ["paper", "accent", ["light"], "rules, borders and focus rings in the menu overlay"],
];

const results = [];
function check(group, minimum, textLabel, textHex, bgLabel, bgHex, where) {
  const value = ratio(textHex, bgHex);
  results.push({ group, minimum, textLabel, bgLabel, value, where, ok: value >= minimum });
}

for (const [text, bg, themes, where] of TEXT) {
  for (const theme of themes) {
    check("Text", 4.5, `${theme} ${text}`, THEMES[theme][text], bg, THEMES[theme][bg], where);
  }
}
for (const [[textTheme, text], [bgTheme, bg], where] of TEXT_ACROSS_THEMES) {
  check("Text", 4.5, `${textTheme} ${text}`, THEMES[textTheme][text], `${bgTheme} ${bg}`, THEMES[bgTheme][bg], where);
}
for (const [fg, bg, themes, where] of NON_TEXT) {
  for (const theme of themes) {
    check("Icons, rules and focus rings", 3, `${theme} ${fg}`, THEMES[theme][fg], bg, THEMES[theme][bg], where);
  }
}

for (const [theme, tokens] of Object.entries(THEMES)) {
  console.log(`${theme.padEnd(5)}  ${Object.entries(tokens).map(([name, hex]) => `${name} ${hex}`).join("  ")}`);
}
for (const group of [...new Set(results.map((r) => r.group))]) {
  const rows = results.filter((r) => r.group === group);
  console.log(`\n${group}: needs ${rows[0].minimum}:1`);
  for (const r of rows) {
    const pair = `${r.textLabel} on ${r.bgLabel}`.padEnd(26);
    console.log(`  ${r.ok ? "ok  " : "FAIL"}  ${pair} ${r.value.toFixed(2).padStart(5)}:1  ${r.where}`);
  }
}

const failures = results.filter((r) => !r.ok);
console.log(
  failures.length
    ? `\n${failures.length} of ${results.length} checks fail.`
    : `\nAll ${results.length} contrast checks pass${drift.length ? ", but the dark-OS fallback has drifted (see above)" : ""}.`,
);
if (failures.length) process.exitCode = 1;
