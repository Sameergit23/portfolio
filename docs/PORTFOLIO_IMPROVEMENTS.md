# What changed, and what's next

December 2026. The site keeps its black, white and red Swiss-grid design, its framework (Next.js) and its addresses. Every change was made in the existing code. Test results are in [TEST_REPORT.md](TEST_REPORT.md).

## Before and after

| | Before | Now |
| --- | --- | --- |
| **First screen** | "I build web & mobile apps end to end." | "I'm Sameer Akhtar. I build digital products that solve real problems.", with Founder & CEO of ByteHUB above it |
| **Navigation** | A Menu button at every size | Six links on wide screens; the red full-screen menu below 1024px |
| **Your story** | A few lines on About | "The story behind ByteHUB" on Home, in full on About |
| **Projects** | Name, one line, tags | The problem, your part, a result labelled by its evidence, the tools, and a film when the mouse is on the card |
| **Case studies** | Long text | A film, animated steps, a short brief, and 30–47% less text |
| **Client work** | Not shown | Two freelance projects from your résumé |
| **Services** | A list | Nine services: the problem, what they get, proof, questions, "Ask about this" |
| **Contact form** | Four fields | Three required; project type, budget, timeline and others optional |
| **Achievements** | Text | A photo gallery with a full-screen view |
| **Blog** | One article, called "Notes" | Categories, contents list, reading progress, author, share links, related articles, seven drafts here and two kept private |
| **Search** | Person and page data | One linked identity (you, the site, ByteHUB) on every page; gallery photos in the sitemap |
| **Analytics** | Page views | Sixteen counted actions, no personal data, no cookies |

## By goal

**Branding.** One position, used on every page, share image and search result: founder, developer, builder. The founder story leads with the problem you had yourself. See [PERSONAL_BRANDING.md](PERSONAL_BRANDING.md).

**Trust.** Every result says what kind of evidence it is: production, tested, prototype or in progress. ByteHUB says "Launched 2026" and not "live" while it's offline. Teaching offline and ByteHUB's students are never added together.

**Conversion.** One red button per screen. The form keeps what was typed if sending fails or the connection drops, and three quick clicks send one email. See [CLIENT_CONVERSION.md](CLIENT_CONVERSION.md).

**Search.** See [SEO_CHECKLIST.md](SEO_CHECKLIST.md).

**Accessibility.** Everything works with a keyboard, with reduced motion and without JavaScript. Automatic checks find no WCAG 2.2 AA problems in light or dark.

## The five audit issues

| Issue | Where it stands |
| --- | --- |
| ByteHUB answers 503 | Its hosting suspended the free services on 18 December. That needs fixing on ByteHUB's side. This site no longer sends people to it |
| Old portfolio on GitHub Pages | Still online. The page to put there is in [SEO_CHECKLIST.md](SEO_CHECKLIST.md) |
| A repository links to a dead Vercel address | The exact change is in [SEO_CHECKLIST.md](SEO_CHECKLIST.md) |
| React error #418 on Home | Cause found and fixed: Vercel refreshed the saved Home page under the address `/index`, so the menu marked a different page than the browser did. It's on every load of the live site today, and gone in local tests of the new version. **Check it once more after going live** |
| Saim-AUS test counts | 135 everywhere, checked against version 1.0.0. That project's own README still says 119 on line 51 |

## Main files

| Area | Files |
| --- | --- |
| Words and facts | `src/content/`: `home`, `story`, `client-work`, `gallery`, `testimonials`, `services`, `contact`, `about`, `tags`, `blog-categories`, `work/*.mdx`, `blog/*.mdx` |
| Pages | `src/app/`: Home, Work, About, Services, Blog, Contact, and the case study and article pages |
| Navigation | `src/components/shell/`: `nav-links`, `top-bar`, `menu-overlay`, `footer` |
| New sections | `src/components/sections/`: `founder-story`, `client-work`, `testimonials`, `gallery`, `related-services`, `cta-strip`, `project-cta` |
| New small parts | `src/components/ui/`: `breadcrumbs`, `disclosure`, `filter-toggle`, `card-film`, `video-control` |
| Case studies | `src/components/case-study/`: `brief`, `demo-video`, `flow`, `message-demo`, `phone-demo` |
| Blog | `src/components/blog/`: `post-contents`, `post-end`, `related-posts`, `read-marker` |
| Form | `src/lib/contact/`, `src/components/contact/project-form.tsx` |
| Search and analytics | `src/lib/json-ld.ts`, `metadata.ts`, `track.ts`, `src/app/sitemap.ts` |

No packages were added.

## Going live

Nothing is live until you say yes. The `next-site` branch deploys to production by itself, so a push is a release.

**Before**

- [ ] Confirm the two gallery photos may be published ([REQUIRED_ASSETS.md](REQUIRED_ASSETS.md), part 1)
- [ ] `npm run lint`, `npx tsc --noEmit` and `npm run build` pass
- [ ] Check Vercel's plan: its terms keep the free plan for personal or non-commercial use, and this site offers paid services. Read vercel.com/legal/terms and decide

**Right after**

- [ ] `npm run check:links -- https://sameerakhtar.com`
- [ ] Open Home on your phone and on a laptop
- [ ] Send yourself one enquiry and reply to it
- [ ] Open the browser console on Home: there should be no red lines (React #418)
- [ ] Submit the sitemap in Search Console

**If something is wrong:** Vercel → Deployments → the previous one → *Instant Rollback*. The old version is back in seconds.

## Still open

1. **Testimonials and client screenshots.** The largest gap for winning clients. Only you can get them.
2. **ByteHUB is offline.** Until it's back, your main project can't be tried.
3. **The drafts** need your reading. Two need your own stories.
4. **About on phones** scores 91–93 for speed in Lighthouse's simulation, the same as before this work. On a connection that is really slowed down, it's ready in 1.9 seconds.
5. **The form's limit** (three messages an hour per connection) is kept in memory on each server. That's enough for a portfolio.
6. **Rankings** can't be promised. Look again after four to eight weeks.
