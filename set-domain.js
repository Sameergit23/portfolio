/**
 * Rewrites every site URL to a new domain (canonical, Open Graph, Twitter,
 * sitemap.xml and robots.txt) so SEO tags always match where the site lives.
 *
 * Usage:
 *   node set-domain.js https://your-site.onrender.com
 *   node set-domain.js https://sameerakhtar.com
 */
const fs = require('fs');
const path = require('path');

const next = (process.argv[2] || '').trim().replace(/\/+$/, '');
if (!/^https?:\/\/.+/.test(next)) {
  console.error('Usage: node set-domain.js https://your-domain.com');
  process.exit(1);
}

const FILES = [
  'index.html', 'work.html', 'about.html', 'gallery.html',
  'honour.html', 'contact.html', 'play.html',
  'sitemap.xml', 'robots.txt',
];

// matches whatever domain is currently in the files
const CURRENT = /https?:\/\/[^"'<>\s\/]+(?=\/|"|'|<|\s|$)/g;
const KEEP = /github\.com|linkedin\.com|upwork\.com|fonts\.(googleapis|gstatic)\.com|schema\.org|sitemaps\.org|www\.w3\.org|vercel\.app|maps\.google\.com/;

let changed = 0;
for (const f of FILES) {
  const p = path.join(__dirname, f);
  if (!fs.existsSync(p)) { console.log('skip (missing): ' + f); continue; }
  const before = fs.readFileSync(p, 'utf8');
  const after = before.replace(CURRENT, (m) => (KEEP.test(m) ? m : next));
  if (after !== before) { fs.writeFileSync(p, after, 'utf8'); changed++; console.log('updated: ' + f); }
  else console.log('no change: ' + f);
}
console.log('\nDone — ' + changed + ' file(s) now point at ' + next);
