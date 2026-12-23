# Content calendar: four weeks

One topic a week, told three ways: an article here, a LinkedIn post, an Instagram Reel. Everything below comes from your own projects. Read it aloud before posting and change what doesn't sound like you.

| Week | Tuesday: article | Wednesday: LinkedIn | Friday: Reel |
| --- | --- | --- | --- |
| 1 | 29 Dec: How I built ByteHUB as a student founder | 30 Dec | 1 Jan |
| 2 | 5 Jan: A real-time messaging app with Socket.IO | 6 Jan | 8 Jan |
| 3 | 12 Jan: How I fixed mobile payments in ByteHUB | 13 Jan | 15 Jan |
| 4 | 19 Jan: A five-agent AI system in five days | 20 Jan | 22 Jan |

**If ByteHUB is still offline on 29 December,** start with week 2 and move week 1 to the week it's back. Readers will try the link.

## How to publish an article

The articles for weeks 1, 2 and 4 are hidden drafts in `src/content/blog/`. Week 3 is kept out of this public repository, because it quotes private code: to use it, put its file in that folder and list it in `src/content/posts.ts`.

1. Run `npm run dev` and read it at `http://localhost:3000/blog/<name>`.
2. Check the notes at the top of the file ("To confirm before publishing").
3. Set `date` to today and `draft: false`.
4. Push. The blog, sitemap, RSS feed and Home update by themselves.
5. In Search Console, paste the address into URL Inspection → Request indexing.

---

## Week 1: the founder story

**Article:** `how-i-built-bytehub-as-a-student-founder`
**Goal:** people remember why ByteHUB exists.

### LinkedIn post

> In my college, a three-month internship is a core subject. Without one, you fail the main exam.
>
> I couldn't find one.
>
> Internships ask for experience. The usual way to get experience is an internship.
>
> So I built the platform I was missing. ByteHUB: train in a live cohort, finish a real project, get first access to internships.
>
> Three things that broke on the way:
>
> 1. Payments worked on my laptop and failed on phones.
> 2. I shipped code before its database migration, and sign-in went down.
> 3. The free server fell asleep when nobody was there.
>
> I wrote down what I built first, and what I'd do differently. Link in the first comment.
>
> If you had to find an internship for your degree: how did you get your first one?

**Visual:** a screen recording of ByteHUB's Home page, or a 1080 × 1350 card: *"I couldn't find an internship. So I built the platform."*
**First comment:** `https://sameerakhtar.com/blog/how-i-built-bytehub-as-a-student-founder?utm_source=linkedin&utm_medium=post&utm_campaign=2026-w53`

### Reel, 30 seconds

| Seconds | On screen | You say |
| --- | --- | --- |
| 0–3 | You, close to the camera. Text: *No internship = no degree* | "In my college, no internship means you fail." |
| 3–9 | You at your laptop | "Everyone wanted experience. Nobody would give me the first one." |
| 9–17 | ByteHUB on your screen | "So I built this. You train, you build a real project, then you get first access to internships." |
| 17–25 | A phone where payment doesn't open | "It broke. Payments worked on my laptop and failed on phones." |
| 25–30 | You again | "I fixed it, and I wrote down how. Link in bio." |

**Caption:** I couldn't find the internship my degree needs. So I built ByteHUB. The full story, with everything that broke, is on my site (link in bio). What was your first internship like?
**Tags:** #ByteHUB #StudentFounder #WebDevelopment #Indore #BCA

---

## Week 2: how messages travel

**Article:** `real-time-messaging-app-with-socket-io`
**Goal:** developers and clients see how you think.

### LinkedIn post

> A phone that loses signal never says goodbye.
>
> So how does a chat app know you've gone offline?
>
> In Hey, my open-source messaging app, "online" isn't a yes or no in the database. It's a note in Redis with an expiry time. If nothing renews it, it disappears by itself.
>
> Two more rules that helped:
>
> → Save the message first, then send it. Nobody should receive something the database doesn't have.
> → Take the sender from the session, never from the message. Otherwise anyone can write as anyone.
>
> Hey isn't finished: the screens and the server still need connecting, and it has no tests yet. I wrote about that too.
>
> The code is in the article. Link in the first comment.
>
> What would you build first in a chat app?

**Visual:** the message animation from the Hey case study (`sameerakhtar.com/work/hey`), recorded from your screen.
**First comment:** `https://sameerakhtar.com/blog/real-time-messaging-app-with-socket-io?utm_source=linkedin&utm_medium=post&utm_campaign=2027-w01`

### Reel, 25 seconds

| Seconds | On screen | You say |
| --- | --- | --- |
| 0–3 | A phone switched to flight mode. Text: *Still online?* | "Your phone just died. How does the app know?" |
| 3–9 | Paper: *Online: yes*, crossed out | "If it saves 'online: yes', you stay online forever." |
| 9–17 | A sticky note with a timer beside it | "So the server writes a note that expires. No signal, no new note." |
| 17–22 | The animation on your screen | "That's how I built it in my messaging app." |
| 22–25 | You | "The code is on my site." |

**Caption:** Online status, explained with a sticky note. The code from my open-source app Hey is in the article (link in bio). Which app feature should I explain next?
**Tags:** #SocketIO #NodeJS #BackendDevelopment #LearnToCode #Developer

---

## Week 3: a bug worth money

**Article:** `fixing-mobile-payments-in-bytehub`
**Goal:** business owners see that you fix what costs them sales.
**First:** the article shows code from ByteHUB's private repository. Publish only if you're happy with that.

### LinkedIn post

> Payments worked on my laptop. On a phone, the payment page never opened.
>
> Two causes were hiding behind one symptom.
>
> 1. My own security header. It told the browser forms may only go to my site. The payment provider's page is opened by a form, so the browser blocked it, exactly as I'd asked.
>
> 2. A pop-up. On small screens the provider's script opens a sheet that needs pop-up windows. Phone browsers block those.
>
> The fix for each was one line. Finding them was the work.
>
> If you sell online, do this today: buy something from your own site, on your own phone, on mobile data.
>
> The full story is in the first comment.

**Visual:** a phone and a laptop side by side, with *Paid ✓* on one and nothing on the other. Use test mode, and hide names and numbers.
**First comment:** `https://sameerakhtar.com/blog/fixing-mobile-payments-in-bytehub?utm_source=linkedin&utm_medium=post&utm_campaign=2027-w02`

### Reel, 30 seconds

| Seconds | On screen | You say |
| --- | --- | --- |
| 0–3 | You tap *Pay* and nothing happens. Text: *Your customers see this* | "You tap pay. Nothing happens." |
| 3–9 | The laptop, working | "On my laptop it was perfect. On phones it was dead." |
| 9–16 | The security header on screen | "First problem: my own security rule was blocking the payment page." |
| 16–23 | A phone with a pop-up blocked | "Second: a pop-up that phones don't allow." |
| 23–30 | You | "Pay on your own site, from your own phone, today. If it breaks, message me." |

**Caption:** Test your own checkout on your own phone. Mine was broken and my laptop never told me. Both fixes are on my site (link in bio).
**Tags:** #Payments #Ecommerce #SmallBusinessIndia #WebDeveloper #Indore

---

## Week 4: AI without the hype

**Article:** `five-agent-ai-system-nexusai`
**Goal:** people who want AI features see a careful builder.
**First:** ask your three teammates whether they're happy to be mentioned, and tag them if they are.

### LinkedIn post

> We built a five-agent AI system in five days. Only two of the agents use a language model.
>
> At the FAR AWAY 2026 hackathon, four of us built NexusAI. You type "deliver 10 packages across Pune with 2 vehicles". It plans, routes, writes to the customers and reports.
>
> The model decides what happens next, and writes the messages. Everything else is a map lookup, a routing engine and arithmetic.
>
> Work that can be exact doesn't need a model.
>
> The other rule: a demo can't depend on one API. If Claude fails, Gemini takes over. If both fail, the same agents run in a fixed order with no AI at all.
>
> It's a prototype, not a product. What broke is in the article. Link in the first comment.
>
> Where have you seen AI used for something a simple rule could do?

**Visual:** the recording from the NexusAI case study, 20 seconds.
**First comment:** `https://sameerakhtar.com/blog/five-agent-ai-system-nexusai?utm_source=linkedin&utm_medium=post&utm_campaign=2027-w03`

### Reel, 30 seconds

| Seconds | On screen | You say |
| --- | --- | --- |
| 0–3 | You. Text: *5 AI agents. 2 use AI.* | "Our AI system has five agents. Only two use AI." |
| 3–10 | NexusAI: typing the goal | "You type what you want delivered. The first agent decides what happens next." |
| 10–17 | The map with its routes | "Finding the route? That's maths. It doesn't need AI." |
| 17–25 | A power cable pulled out | "And if the AI goes down, the same steps run without it." |
| 25–30 | You | "Four people, five days. How it works is on my site." |

**Caption:** Not everything needs AI. How four of us built NexusAI in five days at a hackathon: what we used a model for, and what we didn't (link in bio).
**Tags:** #AIAgents #Hackathon #Python #BuildInPublic #SoftwareEngineering

---

## Making a Reel

- Film upright (1080 × 1920), facing a window, with your phone's back camera.
- Put captions on every line. Many people watch without sound.
- Keep text away from the top and bottom fifth of the screen, where Instagram puts its buttons.
- Cover: white or black, one short line in bold, one red full stop. The same style every week.
- Never show a student's name, a customer's details, a key or an `.env` file.

## What to track

Fill this in one week after each post. The links above mark where a visit came from.

| Week | Article views | Read to the end | LinkedIn impressions | LinkedIn comments | Reel views | Reel saves | Visits to the site | Enquiries |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | | | |
| 2 | | | | | | | | |
| 3 | | | | | | | | |
| 4 | | | | | | | | |

Comments, saves and enquiries matter more than views. After four weeks, make more of the topic that people asked questions about.

## After week four

Five more articles are drafted: teaching 55+ students (26 Jan, needs your stories), from BCA student to founder (2 Feb, needs your stories), ByteHUB's backend architecture (9 Feb, also kept out of this repository), lessons from chat features (16 Feb), and what to consider before building a web application (23 Feb). The last one speaks to clients, so it's a good one to send with a first reply.
