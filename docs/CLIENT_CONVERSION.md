# From visitor to client

## The path

1. **See:** Home says who you are, what you build and where, before any scrolling.
2. **Trust:** real recordings, results labelled by the kind of evidence, client work, your story.
3. **Understand:** each service names the problem, what they get, and the questions people ask.
4. **Act:** one red button per screen, *Start a project*. It leads to a short form.
5. **Answer:** you reply within 24 hours. The site promises this, so keep it.

## What changed for conversion

| Before | Now |
| --- | --- |
| One line about what you do | A headline with your name and the promise, then two buttons |
| No client work shown | Two freelance projects from your résumé on Home and Work |
| Services as a list | Nine services with the problem, what they get, proof and "Ask about this" |
| Form: four fields, no context | Three required fields, plus optional project type, budget, timeline, company, current site |
| Same form for every service | "Ask about this" opens the form with the right project type chosen |
| Case studies ended without a next step | Related services and one clear link at the end |
| No answers to common questions on Home | Questions about cost, time and what they get |
| No way to know what works | Counted events for the form, calls, email and résumé |

What was left out on purpose: pop-ups, countdowns, "only 2 places left", client logos and star ratings. None would be true, and they cost trust.

## Answering an enquiry

The email subject reads `Enquiry: Name (Project type)`. Pressing *Reply* writes to the visitor. Each of these is a starting point: change it to sound like you.

**First reply, the same day**

> Hi [name], thanks for writing. If I understood you: you need [their problem in one line], ideally by [their date].
>
> Two questions so I can answer properly: 1. [what must the first version do?] 2. [is there anything today: a site, a spreadsheet, a design?]
>
> If it's easier to talk, we can take 20 minutes on [day] or [day].

**After the call**

> Here is what I understood, and what I'd build first: [three lines]. It leaves out [what waits]. I'd need [text, photos, access] from you. You'll get a written price and dates by [day].

**No answer after four days** (once, then stop)

> Hi [name], is this still something you want to do? If the timing changed, no problem: tell me when to ask again.

**Saying no**

> Thanks for asking me. This isn't something I'd do well, because [honest reason]. [Someone or something better suited] may help.

## Before you say yes

- What problem does it solve, and for whom?
- Who decides, and who pays?
- What does the first version have to do? What can wait?
- Is there a date that can't move?
- Who writes the text and supplies the photos?
- Who runs it after launch?

Write down the scope, the dates, the price and what counts as finished before the first line of code. Take part of the payment first.

## After each project

1. Ask for two sentences: what was the problem, and what changed? Use their words exactly. Never write it for them.
2. Ask for permission, in writing, to use their name, photo, logo and screenshots.
3. Add it to `src/content/testimonials.ts` (the section appears by itself) and `src/content/client-work.ts`.
4. Ask who else has the same problem.

## Two optional switches

| Set this in Vercel | What appears |
| --- | --- |
| `NEXT_PUBLIC_BOOKING_URL` | "Book a free 20-minute call" on Home, Services, Contact and case studies |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | "WhatsApp" links. The number becomes public, so consider a separate business number |

A booking link is the more useful of the two: a visitor can act at midnight, and your number stays private.

## What to try next

Change one thing at a time and give it a month. With few visitors, numbers jump around, so read the enquiries themselves too.

1. Add one testimonial. It's the largest gap on the site.
2. Add screenshots to the two client projects.
3. Add the booking link.
4. If many people start the form and few finish, remove a field.
