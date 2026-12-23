# Analytics

The site counts visits and a few actions, without cookies. It never records what someone types, their name or their email address. Nothing here needs a cookie banner.

## 1. Choose one tool

| | Vercel Web Analytics (on now) | Umami (recommended) | Google Analytics 4 |
| --- | --- | --- | --- |
| Visits, pages, referrers | Yes | Yes | Yes |
| The events below | **Pro plan only** | Yes | Would need work |
| Campaign links (`utm_…`) | Pro plan with the Plus add-on | Yes | Yes |
| Cookies | None | None | Yes, so it needs a consent banner |
| In the code | Yes | Yes | No |

On Vercel's free plan, visits are counted but the events are not. So the choice is Umami, or Vercel Pro. GA4 was left out on purpose: it needs a consent banner and slows the page.

**To switch to Umami**

1. Create an account at cloud.umami.is and add `sameerakhtar.com` as a website.
2. Copy the *Website ID*. It isn't a secret, but set it yourself in Vercel → Settings → Environment Variables as `UMAMI_WEBSITE_ID` (Production).
3. Redeploy. Umami then replaces Vercel's script.
4. Open the live site, click *Start a project*, and look for `contact_click` under Events.

## 2. The events

| Event | When | Sent with it |
| --- | --- | --- |
| `form_start` | The first field of the enquiry form is touched | Nothing |
| `form_success` | An enquiry was sent | Nothing |
| `form_error` | Sending failed | `reason`: rate-limited or unavailable |
| `contact_click` | A link to /contact | `from`: the page |
| `email_click` | An email link | `from` |
| `booking_click`, `whatsapp_click` | A call or WhatsApp link | `from` |
| `resume_download` | The résumé | `from` |
| `case_study_click` | A case study link | `from`, `project` |
| `service_click` | A service link | `from`, `service` |
| `article_click` | An article link | `from`, `article` |
| `article_read` | The end of an article came into view | `article` |
| `share_click` | A share link under an article | `from`, `to` |
| `github_click`, `linkedin_click`, `live_site_click` | A profile or project link | `from` |

**Conversions:** `form_success`, `booking_click`, `whatsapp_click`, `email_click`. For recruiters, `resume_download`.

The list lives in `src/lib/track.ts`. A new event is one more name there and one `track("name")` call.

## 3. Search tools

**Google Search Console**

1. search.google.com/search-console → Add property → *Domain* → `sameerakhtar.com`.
2. Add the TXT record it shows where your DNS is managed, then press Verify.
3. Sitemaps → `https://sameerakhtar.com/sitemap.xml` → Submit.
4. Come back after two or three days. Data starts from the day you verify.

**Bing Webmaster Tools**

1. bing.com/webmasters → sign in → *Import from Google Search Console*.
2. Check that the sitemap was imported. If not, submit the same address.

Bing's results also feed DuckDuckGo and Copilot.

## 4. Links that show what worked

Add these to links you post, so you can tell a LinkedIn visit from an Instagram one. Lowercase, no spaces, never a person's name.

```
https://sameerakhtar.com/blog/<article>?utm_source=linkedin&utm_medium=post&utm_campaign=2027-w01
https://sameerakhtar.com/?utm_source=instagram&utm_medium=bio
https://sameerakhtar.com/?utm_source=github&utm_medium=profile
```

The enquiry form also asks "Where did you find me?". With few visitors, that answer is worth more than any chart.

## 5. The monthly report

Fifteen minutes, on the first of the month. Copy this table into a sheet.

| Measure | Where to find it | Jan | Feb | Mar |
| --- | --- | --- | --- | --- |
| Impressions | Search Console → Performance | | | |
| Clicks | Search Console | | | |
| CTR (clicks ÷ impressions) | Search Console | | | |
| Average position for "sameer akhtar" | Search Console → Queries | | | |
| Average position for one service search | Search Console → Queries | | | |
| Visitors | Umami or Vercel | | | |
| Enquiries | `form_success`, checked against your inbox | | | |
| Calls | Your calendar | | | |
| Enquiry rate (enquiries ÷ visitors) | Your sum | | | |
| Projects won | You | | | |
| Enquiries that came from an article or post | "Where did you find me?" and referrers | | | |

Then answer three questions in one line each: What brought the best enquiry? Which page do people leave without acting? What one thing changes this month?

**Read small numbers with care.** With 40 visitors, one enquiry more or less changes the rate by 2.5 points. Compare three months, not two weeks.

## Speed

Vercel Speed Insights measures real visitors' phones. Aim for green on LCP, INP and CLS. If one turns red after a change, look at that change first.
