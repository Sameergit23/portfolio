// Runs after every build (postbuild). Makes sure the stylesheet that came out was made from
// today's sources: every class in src/app/portrait.css, and every variable it uses, must be in it.
// A build once reused an old stylesheet from its cache and the portrait's paper covered the live
// Home page. If this fails the build fails, so the site online stays as it was.

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const source = readFileSync("src/app/portrait.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const built = readdirSync(".next/static", { recursive: true })
  .filter((file) => file.endsWith(".css"))
  .map((file) => readFileSync(path.join(".next/static", file), "utf8"))
  .join("\n");

const has = (pattern) => new RegExp(`${pattern}(?![\\w-])`).test(built);
const unique = (pattern) => [...new Set([...source.matchAll(pattern)].map((match) => match[1]))];

const missing = [
  ...unique(/\.(portrait-[\w-]+)/g).filter((name) => !has(`\\.${name}`)).map((name) => `.${name}`),
  ...unique(/var\((--[\w-]+)/g).filter((name) => !new RegExp(`${name}\\s*:`).test(built)),
];

if (missing.length > 0) {
  console.error(`The built CSS is out of date. Missing: ${missing.join(", ")}`);
  console.error("Build again without the cache (delete .next, or on Vercel redeploy without the build cache).");
  process.exit(1);
}
console.log("The built CSS matches its sources.");
