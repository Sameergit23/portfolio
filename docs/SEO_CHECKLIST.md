# SEO checklist

What the site does for search, which page answers which search, and what is left to do outside the code. Nobody can promise a position on Google. These steps make the site clear, fast and easy to trust; ranking then depends on other sites, time and competition.

## Which page answers which search

One page per topic, so pages don't compete. No page exists only for a keyword.

| Someone searches | Page that should answer |
| --- | --- |
| Sameer Akhtar, Sameer Akhtar developer / software developer / full-stack developer / portfolio | `/` |
| Sameer Akhtar Indore, Founder of ByteHUB, CEO of ByteHUB, Sameer Akhtar CEO | `/about` and `/` |
| Sameer Akhtar ByteHUB | `/work/bytehub` |
| Sameer Akhtar projects | `/work` |
| Sameer Akhtar photos | `/about#gallery`, plus the image sitemap |
| Full-stack / freelance web / website / React / Next.js / Node.js / backend developer in Indore | `/services` |
| Freelance software developer in India, SaaS application developer | `/services` |
| How-to searches (Socket.IO chat, Cashfree on mobile, AI agents) | One article each on `/blog` |

## Done in the code

- [x] A unique title and description on every page, and one `h1` with headings in order
- [x] Canonical addresses on `https://sameerakhtar.com`
- [x] Structured data on every page: Person, WebSite and Organization (ByteHUB), linked by `@id`. Also breadcrumbs, services, questions, articles, case studies and gallery photos where they apply
- [x] Identity links (`sameAs`): GitHub `Sameergit23`, LinkedIn `saim23`
- [x] Sitemap with images and real "last changed" dates, `robots.txt`, RSS, `llms.txt`
- [x] Share image for every page and article
- [x] Descriptive file names and alt text for photos
- [x] Links between services, case studies and articles, in both directions
- [x] Case studies and articles readable without JavaScript
- [x] Drafts and unfinished case studies kept out of search

Two choices worth knowing:

- ByteHUB is marked up as a creative work, not a software app. Google reports an error for apps without a price or ratings, and ratings can't be invented.
- Question markup stays because it's accurate and other engines read it. Google shows it as a rich result for very few sites, so don't expect one.

## Your steps after the site is live

1. **Search Console:** open the `sameerakhtar.com` property → Sitemaps → submit `https://sameerakhtar.com/sitemap.xml`.
2. **URL Inspection → Request indexing** for `/`, `/about`, `/services`, `/work`, `/work/bytehub`.
3. **Bing Webmaster Tools:** sign in, choose *Import from Google Search Console*, check the sitemap is there.
4. **Rich Results Test** (search.google.com/test/rich-results): test `/`, `/services` and one article.
5. **Same name, photo and first line on every profile:** see [PERSONAL_BRANDING.md](PERSONAL_BRANDING.md).
6. **Google Business Profile** for "freelance developer in Indore" searches: only if you meet clients in person or at their place, because Google requires that. A service-area profile can hide your home address.

## Changes on other sites

These can't be fixed from this repository.

### 1. ByteHUB is offline

`bytehubnet.com` answers `503`. This site says "Launched 2026", links to the case study instead of the live site, and notes there that it's offline for now.

When it's back: in `src/content/work/bytehub.mdx` set `status: "live"` and `statusNote: ""`, and correct the lines about it being offline in `src/content/about-me.md`, which the AI chat reads. The live link then appears by itself.

Also add a link from ByteHUB's *About* or team page to `https://sameerakhtar.com`. It's the strongest link you can give yourself.

### 2. The old portfolio on GitHub Pages

`https://sameergit23.github.io/Sameer_portfolio/` still answers, and competes with this site for your name. GitHub Pages can't send a real redirect, so replace its `index.html` with:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Sameer Akhtar has moved to sameerakhtar.com</title>
    <link rel="canonical" href="https://sameerakhtar.com/" />
    <meta http-equiv="refresh" content="0; url=https://sameerakhtar.com/" />
  </head>
  <body>
    <p>This site has moved to <a href="https://sameerakhtar.com/">sameerakhtar.com</a>.</p>
  </body>
</html>
```

Leave it up for at least a year. Google treats an instant refresh as a permanent move.

### 3. The `portfolio` repository points to a dead address

On github.com/Sameergit23/portfolio → the gear beside *About* → **Website**: replace `https://portfolio-theta-snowy-14.vercel.app` (it answers 404) with `https://sameerakhtar.com`.

The `main` branch still holds the old HTML site and its README. Either make `next-site` the default branch (Settings → Default branch) or add a line at the top of that README that links to the new site.

### 4. Saim-AUS README

Line 51 says 119 tests. Version 1.0.0 passes 135. This site uses 135.

### 5. Links back to this site

Your GitHub profile and LinkedIn contact info link here already. Still to add: the *Website* field of the Hey, NexusAI and Saim-AUS repositories, LinkedIn *Featured*, and your Instagram bio. Not Upwork: it doesn't allow outside contact links.

## Every month

1. Search Console → Performance → last 28 days compared with the 28 before. Note clicks, impressions, CTR and position ([ANALYTICS_SETUP.md](ANALYTICS_SETUP.md) has the table).
2. A page with many impressions and few clicks needs a better title or description.
3. A search at position 8–20 needs one more useful paragraph, or a link from another page.
4. Pages → *Not indexed*: read the reasons.
5. Publish at least one article.
