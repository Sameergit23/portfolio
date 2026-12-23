# What only you can supply

The site works without these. Each one is hidden or left out until it's real, so nothing on the site is a guess. In order of how much it helps:

## 1. Before going live: please confirm

- [ ] **The two gallery photos** show other people: SAGE University staff on stage, and guests at the advisory board meeting. Are you happy to publish both?
- [ ] **The certificate photo:** the banner reads "SAGE Students Academics Excellence 2025". Is that the event, and what was the certificate for?
- [ ] **ByteHUB's first cohort** is still planned for January 2027.

## 2. Client proof

The largest gap. For each project: may it be named, and what may be shown?

| | Dentist website | Nursing home system | Restaurant website |
| --- | --- | --- | --- |
| On the site | Yes, from your résumé | Yes, from your résumé | Hidden: no facts yet |
| Client's name and permission | Needed | Needed | Needed |
| Year, and how they found you | 2024, Upwork | 2024, Upwork | Needed |
| Desktop screenshot, 1600 × 1000 | Needed | Needed | Needed |
| Phone screenshot, 390 × 844 | Needed | Needed | Needed |
| Tools used | Needed | Needed | Needed |
| One hard part and how you solved it | Needed | Needed | Needed |
| A result they'd confirm | Needed | Needed | Needed |
| Their own words | Needed | Needed | Needed |

**The nursing home system holds residents' records.** Never use a screenshot with a real person in it, even blurred. Fill the system with made-up names first.

Goes in `src/content/client-work.ts`; pictures in `public/images/clients/<slug>/`.

## 3. Testimonials

One or two real ones are enough. For each: their exact words, full name, role, company, and written permission. A photo is optional. Upwork reviews count, if you link to them.

Goes in `src/content/testimonials.ts`. The section shows up by itself.

## 4. Your words

- [ ] **Long-term vision:** what should ByteHUB be in three to five years? Two or three sentences. Goes in `src/content/story.ts`.
- [ ] **"What I learned from teaching more than 55 students":** seven `[FILL]` lines in the draft.
- [ ] **"From BCA student to startup founder":** four `[FILL]` lines in the draft.

## 5. Articles: permission to publish

- [ ] **Code from ByteHUB's private repository** appears in "How I fixed mobile payments" and "How I designed the backend architecture". It holds no keys or student data. Both files are kept out of this repository, which is public. Are you happy to publish them?
- [ ] **NexusAI teammates** are happy to be mentioned.

## 6. More photos

Landscape, 1600px wide or more, sharp, with the date and place. Ask people in them first.

- [ ] Teaching your offline students
- [ ] Smart India Hackathon 2026: the team, the venue, the participation certificate
- [ ] The Research & Innovation Certificate, on its own and readable
- [ ] FAR AWAY 2026, the hackathon where NexusAI was built
- [ ] ByteHUB's launch, or you at work on it

Goes in `src/content/gallery.ts`. New categories become filters by themselves.

## 7. Recordings

- [ ] **Hey:** a screen recording once its screens and server are connected. It's the only case study without a film.

## 8. Settings in Vercel

Set these yourself, and never paste their values into a chat or a file in this repository. "Now" is what the site does without them.

| Variable | Now | Worth it? |
| --- | --- | --- |
| `NEXT_PUBLIC_BOOKING_URL` | No "Book a call" link | Yes, first |
| `UMAMI_WEBSITE_ID` | Events aren't counted on Vercel's free plan | Yes |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No WhatsApp link | Your choice: it makes the number public |
| `GITHUB_TOKEN` | The contribution grid on About is hidden if it's missing | Nice to have |
| `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL` | The "Ask about me" chat is hidden if they're missing | Nice to have |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | The enquiry form needs all three | Keep as they are |
