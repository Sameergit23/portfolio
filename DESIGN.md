# Sameer Akhtar — Portfolio Design Spec (Swiss Grid)

## Who and what
- Sameer Akhtar, full-stack developer from Indore, India. BCA student at SAGE University (finishing Jan 2027).
- Builds web and mobile apps: Next.js, React, TypeScript, Tailwind, React Native, Node.js, Express, MongoDB, PostgreSQL, Stripe, Razorpay.
- Founder of ByteHUB (bytehubnet.com), a training and internship platform for students. Teaches 55+ students offline. Research & Innovation Certificate from the CMD of SAGE University. Smart India Hackathon 2026 participant.
- Identity, in this order everywhere: Founder & CEO of ByteHUB, full-stack developer, product builder.
- Audience: freelance clients first, and recruiters (fresher roles). Every page ends with two actions: "Start a project" (primary) and "Download résumé" (secondary).
- Hero line: "I'm Sameer Akhtar. I build digital products that solve real problems."
- Teaching offline (55+ students) and ByteHUB's cohorts are separate: never add their numbers together.
- Links: github.com/Sameergit23, linkedin.com/in/saim23, email hello@sameerakhtar.com.

## Style rules
- International Typographic Style. One grid, one type family system, one accent colour.
- Radius 0 everywhere. No shadows. No gradients. No emoji. Depth comes from 1px rules and black/white inversion.
- One exception: Home's 3D portrait is a real object, so it has soft shadows and one light passing over its paper. Nothing else on the site does.
- Text flush left, ragged right. Sections are numbered 01, 02, 03 in mono.
- The 12 column lines are drawn on the page (grid-line colour) behind the hero.
- Red is used once or twice per screen: the primary button, a section number, a full stop at the end of a big heading.

## Colour tokens
| token     | light   | dark    | use |
| paper     | #FFFFFF | #0A0A0A | page background |
| ink       | #0A0A0A | #F5F5F5 | text, 1px rules |
| accent    | #E4002B | #FF3B4E | primary button, numbers, full stops |
| muted     | #5C5C5C | #A3A3A3 | secondary text |
| surface   | #F2F2F2 | #171717 | image placeholders, inputs |
| grid-line | #E6E6E6 | #262626 | visible column lines (decoration only) |
- Primary button: light = accent bg + white text; dark = accent bg + #0A0A0A text.
- Menu overlay is always accent (#E4002B) bg with white text.

## Typography (Google Fonts via next/font)
- Inter Tight (500, 600): display and headings.
- Inter (400, 500, 600): body and UI.
- JetBrains Mono (400, 500): labels, numbers, section indexes, code.
| style   | size (desktop)             | line-height | weight | tracking |
| display | clamp(56px, 10vw, 156px)   | 0.90        | 600    | -0.045em |
| h1      | clamp(48px, 7vw, 96px)     | 1.00        | 600    | -0.03em  |
| h2      | clamp(40px, 5.4vw, 80px)   | 1.00        | 600    | -0.035em |
| h3      | 32px                       | 1.15        | 500    | -0.01em  |
| body-lg | clamp(17px, 1.5vw, 21px)   | 1.5         | 400    | 0        |
| body    | 16px                       | 1.6         | 400    | 0        |
| label   | 12px mono, UPPERCASE       | 1.4         | 500    | +0.06em  |

## Grid and spacing
- Desktop 1440: 12 columns, 24px gutter, 48px side margin. Max content width 1344px, centred.
- Tablet 768: 8 columns, 20px gutter, 32px margin. Mobile 390: 4 columns, 16px gutter, 20px margin.
- Spacing scale (px): 4, 8, 16, 24, 32, 48, 64, 96, 128. Section bottom padding: clamp(64px, 8vw, 120px).
- Touch targets at least 44px tall. Buttons 56px tall.

## Components
- Button primary: accent bg, white text, 56px tall, 28px side padding, 15px/600, trailing arrow. Hover: ink bg. Focus: 2px ink outline, 3px offset.
- Button secondary: 1px ink border, ink text. Hover: ink bg, paper text.
- Text link: underline, 4px offset. Hover: accent colour.
- Menu button: mono 12px uppercase "Menu +", 1px border, 44px tall.
- Availability badge: 1px border, 8px accent square, mono 12px uppercase "Open to fresher roles & freelance".
- Tag: 1px border, mono 11px uppercase, 5px 9px padding. Filled tag (ink bg) for "Live product".
- Section header: 1px ink top rule, mono number in accent, h2 title, mono count on the right like "(04)".
- Project row: number | name (Inter Tight 28-44px) | one-line description | tags + arrow. Hover: row inverts to ink bg, number and arrow turn accent.
- Project card: 16:10 surface image box with 1px border and mono number top-left, then name and status tag, the problem in one sentence, three ruled rows (My part, the result, Stack) and links: Case study, Live site (only while it's live), GitHub (only when public).
- Result label: every result says what kind of evidence it is: Production result, Tested result, Prototype demo or Progress so far.
- 3D portrait (Home only): a 4:5 card with a 1px border. Sameer's black-and-white cutout with its white outline and sparkles stands on crumpled paper in brand red (#E4002B in both themes), his head rising out of the top. Around it: a chrome ring, a silver asterisk and a black </> keycap, never over his face, the text or the buttons. The back is near-black with white type in both themes.
- Portrait controls: three joined 44px mono cells as wide as the frame: Flip portrait, Original (the yellow paper), Pause. Ink while on. Two rows under 324px.
- Highlight: big Inter Tight value (56px) + mono label. Only real numbers.
- Disclosure: a line with a + that turns into a ×, on a native <details>. For questions and service details.
- Filter toggle: tag type at 44px tall, ink when pressed. Shows only with two or more choices.
- Gallery: 16:10 photos two across, a "View" chip bottom-right, a title and one line under each. The lightbox is a full paper screen: counter and Close on top, caption and arrows below.
- "Ask about me" button (only with an AI key): fixed bottom right, 44px, ink with a paper outline so it shows on the footer too. The footer's last row ends above it, and it steps aside while the portrait's controls pass behind it.
- Breadcrumbs: mono label, "Home / Work / ByteHUB", at the top of case studies and articles. Phones leave out the last part: the heading is right below.
- Article cover: 16:10 with a 1px border, from 768px. Phones go straight to the text.
- Contents list: beside an article from 1024px (it stays in view), folded above it below that.
- Reading progress: a 4px accent line along the top of an article, moved only by scrolling.
- CTA strip: one h3 line between 1px rules with an arrow, closing a case study or article. Not red.
- Footer: ink block, display line "Let's build something.", email, both buttons, GitHub/LinkedIn, © line.

## Layout and navigation
- Top bar on every page: name + "Full-stack developer" (links home). From 1024px: links to Home, Work, About, Services, Blog, Contact and Résumé ↓ (the current page underlined), then search and Light/Dark. Below that: the clock (from 768px) and the Menu button.
- Full-screen menu (below 1024px): accent bg, white text, giant numbered links 01 Home, 02 Work, 03 About, 04 Services, 05 Blog, 06 Contact; side column with badge, email, socials. Close button + Esc closes.
- Home, in order: hero, highlights, featured projects, the story behind ByteHUB, client work, testimonials (hidden while there are none), services, how we work, achievements, writing, questions, start here.
- The "Indore, IN — HH:MM IST" clock also sits beside the © in the footer, with "Back to top".
- Section numbers close up when a section has nothing to show.
- Routes: / , /work , /work/[slug] , /about , /services , /contact , /blog , /blog/[slug].

## Motion
- Easing: cubic-bezier(0.22, 1, 0.36, 1) for everything. Precise, never bouncy.
- Hover 200ms. Hovers that draw or slide run 400ms: this easing is 97% done halfway, so they read as 200ms.
- Drawn hovers: a button fills with its hover colour from the left, a project or post row fills down from its top rule, "Case study" underlines from the left, arrows re-enter along their own direction, + and × make a quarter turn.
- Drawn states: an ink rule along the focused field, the Light/Dark block slides across, the check on "Copied" draws itself, nine 4px squares pulse beside "Sending…" and "Thinking…".
- 3D portrait: turns up to 10° sideways and 8° up or down towards the pointer, 1200px perspective; the paper moves least, the keycap most, and shadows fall away from the pointer. The objects float slowly (6 to 8.5s a turn). It flips in 800ms with cubic-bezier(0.65, 0, 0.35, 1), the only other easing, so the turn is seen. On load: paper, Sameer, then the objects, done in 1.1s without holding back the text; phones skip that, because it starts below their first screen. Off screen or paused, nothing runs.
- Project cards play the project's film over the cover while a mouse is on the card (no touch, reduced motion or data saving).
- Home's "Start a project" leans up to 6px towards a mouse pointer. One button on the site does this.
- Project cards and photos rise in as they scroll into view, like the ruled lists.
- Case study films: silent 16:10 recordings (and one phone film) that play over the cover while on screen, loop, and always have a Pause button; a 4px accent line shows how far along they are. Captions say how each was made. No autoplay with reduced motion or data saving.
- Case study stories: in Flow a 12px accent square travels from step to step, 600ms a step, and lands on the accent one; MessageDemo and Exchange tell theirs at the same pace. They play once, under five seconds, with a Replay button where something moves.
- Case study text stays short: a step or card is one sentence, and the cause and lesson of a hard part sit behind "The full story".
- Heading reveal 600ms, line by line from a mask, 80ms stagger.
- Page change: solid accent block wipes across, 900ms total. Grid lines draw top to bottom on first load.
- Menu: overlay slides down 600ms, links rise in order with 60ms stagger.
- prefers-reduced-motion: opacity fades only, 150ms.

## Content: projects
| no | slug     | name     | one line                                    | status, then tags             |
| 01 | bytehub  | ByteHUB  | Training & internship platform for students | Launched 2026, Founder, EdTech |
| 02 | saim-aus | Saim-AUS | Open-source authentication service          | Open source, Auth              |
| 03 | hey      | Hey      | Real-time messaging app                     | In progress, Real-time, Messaging |
| 04 | nexusai  | NexusAI  | Five AI agents that run an operation        | Prototype, AI, Hackathon       |
ByteHUB's status goes back to "live" (Live product, with a Live site link) once bytehubnet.com is up.
Featured on Home: ByteHUB, Saim-AUS, NexusAI.
