# Test report

Run on 23 December 2026 against the production build on this computer (`npm run build`, then `npm run start` on port 3100), and then on the live site after it was released the same day (see "On the live site"). The project has no automated test suite; browser checks were scripted in Chrome for this report. The form and no-JavaScript checks ran before the last layout fix (article covers on phones), which doesn't touch them.

## Results

| Check | Result |
| --- | --- |
| Type check (`npx tsc --noEmit`) | Pass |
| Lint (`npm run lint`) | Pass |
| Production build | Pass, 31 pages |
| Layout at 320, 375, 390, 414, 768, 1024, 1366, 1440 and 1920px | 12 pages each, 108 views: nothing overflows, no console errors |
| Accessibility (axe, WCAG 2.2 AA and best practice) | 48 views, light and dark, phone and desktop: 0 problems |
| Colour contrast (`npm run check:contrast`) | 25 of 25 |
| Links (`npm run check:links`) | 153 addresses, all work |
| Menus, keyboard, theme, gallery, films, article tools | 29 of 29 |
| Enquiry form | 16 of 16 |
| Titles, descriptions, headings, canonicals, structured data links | 11 pages, no problems |
| Without JavaScript, and with reduced motion | 12 pages each: all text shows, no film plays by itself |

## On the live site

| Check | Result |
| --- | --- |
| React error #418 on Home | Gone, in all seven set-ups that showed it before |
| Console errors on eight other pages | None |
| Links | 153 addresses, all work |
| Menus, keyboard, theme, gallery, films, article tools | 28 of 29. "Back to top" was covered by the chat button |
| Titles, descriptions, headings, structured data | No problems |
| Drafts and unknown addresses | 404 |
| Lighthouse on phones | Home 96, About 94, article 96, Contact 99. 100 for everything else |
| Lighthouse on desktop, Home | 100 in every category |

## Lighthouse on this computer

Performance / Accessibility / Best practices / SEO

| Page | Phone | Desktop |
| --- | --- | --- |
| Home (three phone runs) | 99–100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Work | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| About (two phone runs) | **91–93** / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Services | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Contact | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| ByteHUB case study | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Article | 99–100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

The earlier baseline was 100 for performance, accessibility and SEO, and 96 for best practices. The missing 4 points fit React error #418, below, because Lighthouse marks down pages with console errors.

**About on phones** isn't slower than before: the version that is live today scores 90 on the same computer. Its largest item is your photo, and Lighthouse's simulation makes it wait for the scripts. With a connection that is really slowed down, the photo appears at 1.9 seconds, together with the first text.

## React error #418

- **The old version, live:** it appeared on every load, in all seven set-ups tried.
- **The new version, live:** it doesn't appear in any of them.
- **Cause, confirmed in the live page's own HTML:** when Vercel refreshes the saved Home page, it renders it as `/index`. The menu then marks no page as current, while the browser marks Home, and React reports the difference.
- **Fix:** the menu treats `/index` as `/`, and Home no longer needs refreshing.

## The enquiry form

Sent through a stand-in for the email service, so no real email was sent.

- Empty form: name, email and message are marked, each with a reason, and the first one gets the focus
- A wrong email or web address is marked and the rest is kept
- Three quick clicks send one email
- The same enquiry sent twice carries the same key, so the email service drops the second
- If email is down, an error shows and the text is kept
- With no connection, it says so and the text is kept
- The fourth message in an hour is refused, with your email address as another way
- A robot that fills the hidden field sees "sent", and nothing is sent
- *Reply* goes to the visitor
- Analytics receives "started" and "sent", and nothing that was typed

## Found by testing, and fixed

| Problem | Fix |
| --- | --- |
| Three quick clicks sent three emails | The form locks at the first click |
| Sending with no connection lost the text | It's checked before sending |
| "Degree → First job" was too wide at 320px | Smaller gaps on the narrowest phones |
| Article covers cost phones about 9 points | Phones go straight to the text |
| The "Ask about me" button covered "Back to top", and was hard to see on the footer. It only shows with an AI key, so only the live site had it | The footer leaves room for it, and it has a light outline |
| An article's structured data pointed at a blog that wasn't on the page | It now carries the blog's name and address |

## Good to know

- **An address that doesn't exist** can answer 200 the first time and 404 after that. The page says "not found" and asks search engines not to list it. The version before did the same on this computer.
- **Other sites, checked today:** `bytehubnet.com` answers 503, `portfolio-theta-snowy-14.vercel.app` 404, and the old GitHub Pages portfolio 200.

## Not tested

- Real email delivery from the new form: send yourself one enquiry
- Safari, Firefox, and real phones. Everything here ran in Chrome
- A person using a screen reader. The labels and order were checked by tools only
- The WhatsApp and booking links, because neither is set up
- The "Ask about me" chat's answers, because there's no AI key on this computer
