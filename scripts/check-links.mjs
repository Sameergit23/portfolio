// Crawls the running site from its home page and reports internal links that don't work:
// pages and files that don't answer 200, and #fragments that point at nothing. Run it against
// a production build:
//
//   npm run build && npm run start      (or any running copy of the site)
//   npm run check:links                 checks http://localhost:3000
//   npm run check:links -- http://localhost:3100
//
// Links to the live domain (canonical URLs, share images, the sitemap and the feed) are
// checked against the local copy, so they're covered too. Other sites aren't checked.

const base = new URL(process.argv[2] ?? "http://localhost:3000");
const live = new URL(process.env.SITE_URL || "https://sameerakhtar.com");

/** Checked URLs (without #fragment) → { status, html?, ids? }. */
const results = new Map();
/** Target URL (with #fragment if any) → pages that link to it. */
const referrers = new Map();
const queue = [];

function resolve(raw, from) {
  if (!raw || /^(mailto|tel|javascript|data|blob):/i.test(raw)) return null;
  let url;
  try {
    url = new URL(raw.replace(/&amp;/g, "&"), from);
  } catch {
    return null;
  }
  if (url.origin === live.origin) url = new URL(url.pathname + url.search + url.hash, base);
  return url.origin === base.origin ? url : null;
}

function note(raw, from) {
  const url = resolve(raw, from);
  if (!url) return;
  const key = url.href;
  if (!referrers.has(key)) referrers.set(key, new Set());
  referrers.get(key).add(from === base.href ? "/" : new URL(from).pathname);
  const page = new URL(url);
  page.hash = "";
  if (!results.has(page.href) && !queue.includes(page.href)) queue.push(page.href);
}

const attr = (html, tag, name) =>
  [...html.matchAll(new RegExp(`<${tag}\\b[^>]*?\\s${name}="([^"]*)"`, "gi"))].map((m) => m[1]);

function linksIn(text, url, type) {
  if (type.includes("html")) {
    return [
      ...attr(text, "a", "href"),
      ...attr(text, "link", "href"),
      ...attr(text, "img", "src"),
      ...attr(text, "img", "srcset").flatMap((set) => set.split(",").map((part) => part.trim().split(/\s+/)[0])),
      ...attr(text, "script", "src"),
      ...[...text.matchAll(/<meta\b[^>]*?(?:property|name)="(?:og:image|twitter:image)"[^>]*?content="([^"]*)"/gi)].map((m) => m[1]),
    ];
  }
  if (type.includes("xml")) return [...text.matchAll(/<(?:loc|link|guid)[^>]*>([^<]+)</g)].map((m) => m[1].trim());
  if (url.endsWith("/robots.txt")) return [...text.matchAll(/^Sitemap:\s*(\S+)/gim)].map((m) => m[1]);
  return [];
}

async function check(url) {
  try {
    const response = await fetch(url, { redirect: "follow" });
    const type = response.headers.get("content-type") ?? "";
    const crawl = type.includes("html") || type.includes("xml") || url.endsWith("/robots.txt");
    const text = crawl ? await response.text() : (await response.arrayBuffer(), "");
    const ids = type.includes("html") ? new Set(attr(text, "[a-z0-9]+", "id")) : undefined;
    results.set(url, { status: response.status, ids });
    if (response.ok && crawl) for (const link of linksIn(text, url, type)) note(link, url);
  } catch (error) {
    results.set(url, { status: `failed (${error.cause?.code ?? error.message})` });
  }
}

for (const start of ["/", "/robots.txt", "/sitemap.xml", "/rss.xml"]) note(start, base.href);
while (queue.length) await Promise.all(queue.splice(0, 6).map(check));

const broken = [];
const missingFragments = [];
for (const [target, from] of referrers) {
  const url = new URL(target);
  const hash = decodeURIComponent(url.hash.slice(1));
  url.hash = "";
  const result = results.get(url.href);
  const where = [...from].slice(0, 4).join(", ") + (from.size > 4 ? ` and ${from.size - 4} more` : "");
  if (!result || result.status !== 200) broken.push(`${url.pathname}${url.search} → ${result?.status ?? "not checked"}  (linked from ${where})`);
  else if (hash && result.ids && !result.ids.has(hash)) missingFragments.push(`${target.replace(base.origin, "")}  (linked from ${where})`);
}

const pages = [...results.values()].filter((r) => r.ids).length;
console.log(`Checked ${results.size} URLs on ${base.origin} (${pages} pages).`);
if (broken.length) console.log(`\nBroken (${broken.length}):\n  ${broken.join("\n  ")}`);
if (missingFragments.length) console.log(`\n#fragments with no matching id (${missingFragments.length}):\n  ${missingFragments.join("\n  ")}`);
if (!broken.length && !missingFragments.length) console.log("Every internal link works.");
process.exitCode = broken.length || missingFragments.length ? 1 : 0;
