# Sameer Akhtar — portfolio

The portfolio of Sameer Akhtar, a full-stack developer from Indore, India: case studies, client work, services, a blog and an enquiry form, in an International Typographic Style (Swiss grid) design. Live at **https://sameerakhtar.com**.

- **Design spec:** [DESIGN.md](DESIGN.md) — colours, type, grid, components, motion.
- **Guides:** [docs/](docs) — what changed and why, SEO, content calendar, branding, client conversion, analytics, assets still needed, test results.
- **Working rules:** [CLAUDE.md](CLAUDE.md) — tokens only, 390/768/1440 px, accessibility, no invented facts (unknown content is a `[FILL]` placeholder).

## Tech stack

| Area | What it uses |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS v4 with design tokens in `src/app/globals.css`; light and dark themes via next-themes |
| Fonts | Inter Tight, Inter and JetBrains Mono, self-hosted by `next/font` |
| Content | MDX (`@next/mdx`) for case studies and posts; code highlighted at build time with Shiki (rehype-pretty-code) |
| Motion | Motion (heading reveals, grid lines, menu, page transitions) with CSS fallbacks; drawn hovers and loaders in plain CSS, after elements from uiverse.io (see [Credits](#credits)); reduced motion respected |
| Contact form | Server Action with zod validation, a honeypot, a rate limit and delivery by Resend |
| Extras | GitHub contribution grid (GraphQL), ⌘K command palette (cmdk), "Ask about me" AI chat (Vercel AI SDK, any OpenAI-compatible provider) |
| SEO | Per-page metadata and canonical URLs, Open Graph images and icons drawn with `next/og`, sitemap, robots.txt, RSS feed, schema.org JSON-LD on every page (`src/lib/json-ld.ts`: Person, WebSite, Organization, ImageObject, Article, BlogPosting, FAQPage, Service, breadcrumbs) and `/llms.txt` for AI assistants. A case study whose frontmatter still has `[FILL]` is `noindex` and left out of the sitemap, structured data and llms.txt |
| Analytics | Vercel Web Analytics and Speed Insights on Vercel, or Umami — all cookieless |

## Run it locally

Needs Node.js 20.9 or newer (developed on Node 24).

```bash
npm install
cp .env.example .env.local   # optional: every variable is optional while developing
npm run dev                  # http://localhost:3000
```

To try the production build: `npm run build && npm run start`.

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload. Draft blog posts show here only. |
| `npm run build` / `npm run start` | Production build, then serve it on port 3000. |
| `npm run lint` | ESLint (run `npx tsc --noEmit` for a type check). |
| `npm run check:contrast` | Checks every text/background colour pair in both themes meets WCAG contrast. |
| `npm run check:links -- <url>` | Crawls a running site and reports broken internal links and `#fragments`. |
| `npm run check:chat -- <url>` | Asks the AI chat five test questions and checks the answers keep to its rules. |

## Where things live

```
src/app/         routes: pages, /api/chat, sitemap, robots, RSS, share images, icons
src/components/  UI, grouped by area (shell, home, case-study, blog, chat, command, …)
src/content/     all copy and data — edit content here, not in components
src/lib/         helpers: metadata, GitHub API, rate limits, motion tokens, MDX plugins
public/          static files: resume.pdf, Sameer's photos (images/about/), project images
scripts/         the check:* scripts
```

## Editing content

All text lives in `src/content`. Search for `[FILL` to find what still needs your words.

| To change | Edit |
| --- | --- |
| Name, email, domain, socials, location | `src/content/site.ts` |
| Home copy, highlights and section titles | `src/content/home.ts` |
| The 3D portrait on Home: its words, pictures and motion | `docs/HERO_PORTRAIT.md` says where |
| The story behind ByteHUB (Home and About) | `src/content/story.ts` |
| Client work (`published: false` keeps an entry hidden) | `src/content/client-work.ts` |
| Gallery photos, captions and categories | `src/content/gallery.ts` |
| About page | `src/content/about.ts`, `src/content/about/intro.mdx`, `src/content/about/outside-code.mdx` |
| Services, process, pricing note | `src/content/services.ts` |
| Contact page, the form's budgets, timelines and sources | `src/content/contact.ts` |
| Testimonials (the section hides while the list is empty) | `src/content/testimonials.ts` |
| Core stack | `src/content/stack.ts` |
| What the AI chat knows | `src/content/about-me.md` (lines still containing `[FILL]` are left out) |

Files to add to `public/`: `resume.pdf` (until it exists, résumé links lead to /contact), Sameer's photos in `images/about/` (the main photo is 4:5; paths, alt text and sizes live in `src/content/about.ts`) and project images.

### Add a project (case study)

1. Copy an existing file in `src/content/work/` to `src/content/work/<slug>.mdx`. The slug becomes the URL: `/work/<slug>`.
2. Fill in the frontmatter: `title`, `oneLine`, `role`, `year`, `stack`, `tags`, `status` (from `src/content/tags.ts`; `live` also shows the Live site link), `statusNote`, `problem`, `contribution`, `result` (`kind` says what sort of evidence it is), `goals`, `responsibilities`, `services` (slugs from `services.ts`), `siteUrl`, `repoUrl` (`""` hides a link), `cover` (`{ src: "/work/<slug>/cover.png", alt: "…" }`; `src: ""` shows a placeholder) and `featured` (`true` puts it on Home).
3. Keep the six `##` section headings (The problem, My approach, Architecture, Hard parts and how I solved them, Result, What I'd do differently); the page numbers them.
4. Images: put them in `public/work/<slug>/` and use `<Figure src="/work/<slug>/name.png" alt="…" width={1600} height={1000} caption="…" />`.
5. Optional film: add `video` to the frontmatter (`src`, `smallSrc`, `label`, `caption`) to play a silent 16:10 screen recording over the cover. Put the MP4s (H.264, about 2 MB or less, plus a 960px one for phones) in `public/videos/work/`, and say in the caption how it was recorded.
6. Keep the text short and let the blocks tell it: `<Flow>` (a process, step by step), `<Exchange>` (real calls and answers), `<MessageDemo>`, `<PhoneDemo>`, `<Steps>`, `<Cards>`, `<Merge>`, `<Challenge>`, `<Stats>` and `<Checklist>` (`src/components/case-study/`).
7. Import the file and add it to `sources` in `src/content/projects.ts`. The order there is the display order.

The build checks the frontmatter and fails with the file and field named if something is wrong. The case study gets its share image, sitemap entry and command palette entry automatically.

### Add a blog post

1. Create `src/content/blog/<slug>.mdx` (URL: `/blog/<slug>`) with this frontmatter:
   ```yaml
   ---
   title: "Post title"
   description: "One sentence, 170 characters at most: under the title, in search results and in the RSS feed."
   date: "2026-12-01"   # YYYY-MM-DD; posts are listed newest first
   updated: "2026-12-20" # optional: the last change a reader would notice
   category: "Backend Development" # one of src/content/blog-categories.ts
   tags:
     - "Next.js"
   project: "saim-aus"  # the project it's about; its cover is the featured image
   services:            # up to three slugs from services.ts, linked at the end
     - "backend-apis"
   draft: true          # drafts show in npm run dev only; set false to publish
   ---
   ```
2. Write the body in Markdown/MDX. Fenced code with a language (```ts) is highlighted; reading time is counted automatically. `<Flow>`, `<Steps>`, `<Merge>` and `<Checklist>` work in posts too. The `##` headings become the contents list. Images use `<Figure … />` as above (plain Markdown images aren't supported, so the page can reserve their space).
3. Import the file and add it to `sources` in `src/content/posts.ts`.

Once a post isn't a draft, it appears on /blog, in the RSS feed and sitemap, in the command palette, and under "Writing" on Home. Seven drafts are waiting: see [docs/CONTENT_CALENDAR.md](docs/CONTENT_CALENDAR.md).

## Environment variables

Copy `.env.example` to `.env.local` locally, or set them in Vercel (Settings → Environment Variables). All are optional: each feature hides or falls back without its variable. Values read at build time need a redeploy after changing.

| Variable | Used for | Read | Without it |
| --- | --- | --- | --- |
| `SITE_URL` | Only if the live address isn't `https://sameerakhtar.com` | Build | Uses `https://sameerakhtar.com` |
| `NEXT_PUBLIC_BOOKING_URL` | "Book a free 20-minute call" (Cal.com, Calendly…) | Build | The links are hidden |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | "WhatsApp" links: the number with its country code; it becomes public | Build | The links are hidden |
| `GITHUB_TOKEN` | Contribution grid on About (a classic token with no scopes) | Build, then hourly | The Activity section is hidden |
| `RESEND_API_KEY` | Contact form delivery | Each message | Messages are only logged; in production the form shows an error with the email address |
| `CONTACT_TO_EMAIL` | Inbox that receives contact form messages | Each message | Same as above |
| `CONTACT_FROM_EMAIL` | Sender, on a domain verified in Resend, e.g. `Portfolio <form@mail.sameerakhtar.com>` | Each message | Resend's test sender (delivers only to the Resend account's own email) |
| `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL` | "Ask about me" chat: any OpenAI-compatible API; use a fast chat model | Build (button) and each question | The chat and its palette action are hidden |
| `UMAMI_WEBSITE_ID` | Umami analytics instead of Vercel's | Build | Vercel Analytics on Vercel, nothing elsewhere |
| `UMAMI_SCRIPT_URL` | Self-hosted Umami only | Build | Umami Cloud |

`VERCEL` and `NODE_ENV` are set automatically. Never commit `.env.local`: `.gitignore` excludes every `.env*` file except `.env.example`.

## Deploying (Vercel)

1. Import the GitHub repository in Vercel. The Next.js preset and default build settings work as they are (the app is at the repository root).
2. Add the environment variables above for **Production** and **Preview**, then redeploy.
3. Domains: `sameerakhtar.com` is the primary domain and `www.sameerakhtar.com` redirects to it, because canonical URLs, the sitemap and the feed use the address without `www` (`site.url` in `src/content/site.ts`). Add the DNS records exactly as Vercel shows them in Settings → Domains.
4. Turn on Web Analytics and Speed Insights in the Vercel project; they load only on Vercel builds.
5. After deploying, check the live site: `npm run check:links -- https://sameerakhtar.com` and `npm run check:chat -- https://sameerakhtar.com`.

Notes:
- The contact form (3 messages an hour per IP) and the chat (10 questions an hour per IP) keep their rate limits in memory, so each server instance counts separately. That's enough for a portfolio; move them to a shared store (e.g. Redis) if traffic grows.
- Share images and icons are generated at build time from the brand fonts in `@fontsource/*`.
- Under Cache Components, the first request to a page that doesn't exist can return 200 with a `noindex` "not found" page before later requests return 404. The content is never shown.

## Credits

These small animations are rebuilt, with this site's own tokens and easing, from elements published under the MIT licence on [uiverse.io](https://uiverse.io):

| Here | After |
| --- | --- |
| Button fill | [new-bird-34](https://uiverse.io/adamgiebl/new-bird-34) by adamgiebl |
| Project and post row fill | [black-pug-29](https://uiverse.io/Dashrath-Sharma/black-pug-29) by Dashrath-Sharma |
| Arrows re-entering | [fresh-tiger-82](https://uiverse.io/vinodjangid07/fresh-tiger-82) by vinodjangid07 |
| "Case study" underline, menu row rule | [empty-moose-12](https://uiverse.io/alexmaracinaru/empty-moose-12) by alexmaracinaru |
| Rule along the focused field | [mean-goose-92](https://uiverse.io/VijinV/mean-goose-92) by VijinV |
| + and × turning | [angry-dragonfly-77](https://uiverse.io/OnCloud125252/angry-dragonfly-77) by OnCloud125252 |
| Light/Dark sliding block | [heavy-dragonfly-92](https://uiverse.io/Pradeepsaranbishnoi/heavy-dragonfly-92) by Pradeepsaranbishnoi |
| Check on "Copied" | [ancient-turtle-91](https://uiverse.io/andrew-manzyk/ancient-turtle-91) by andrew-manzyk |
| Squares beside "Sending…" and "Thinking…" | [ugly-shrimp-50](https://uiverse.io/JkHuger/ugly-shrimp-50) by JkHuger |
