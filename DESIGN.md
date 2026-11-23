# Sameer Akhtar — Portfolio Design Spec (Swiss Grid)

## Who and what
- Sameer Akhtar, full-stack developer from Indore, India. BCA student at SAGE University (finishing Jan 2027).
- Builds web and mobile apps: Next.js, React, TypeScript, Tailwind, React Native, Node.js, Express, MongoDB, PostgreSQL, Stripe, Razorpay.
- Founder of ByteHUB (bytehubnet.com), a training and internship platform for students. Teaches 55+ students offline. Research & Innovation Certificate from the CMD of SAGE University. Smart India Hackathon 2026 participant.
- Audience: recruiters (fresher roles) AND freelance clients, equally. Every page ends with two actions: "Start a project" (primary) and "Download résumé" (secondary).
- Hero line: "I build web & mobile apps end to end."
- Links: github.com/Sameergit23, linkedin.com/in/saim23, email hello@sameerakhtar.com (placeholder).

## Style rules
- International Typographic Style. One grid, one type family system, one accent colour.
- Radius 0 everywhere. No shadows. No gradients. No emoji. Depth comes from 1px rules and black/white inversion.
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
- Project card: 16:10 surface image box with 1px border and mono number top-left, then name, "Case study →", one line, tags.
- Proof stat: big Inter Tight number (56px) + mono label. Only real numbers.
- Footer: ink block, display line "Let's build something.", email, both buttons, GitHub/LinkedIn, © line.

## Layout and navigation
- Top bar on every page: name + "Full-stack developer" (links home) | "Indore, IN — HH:MM IST" live clock | "Résumé ↓" + Menu button.
- Full-screen menu: accent bg, white text, giant numbered links 01 Home, 02 Work, 03 About, 04 Services, 05 Contact, 06 Blog; side column with badge, email, socials. Close button + Esc closes.
- Routes: / , /work , /work/[slug] , /about , /services , /contact , /blog , /blog/[slug].

## Motion
- Easing: cubic-bezier(0.22, 1, 0.36, 1) for everything. Precise, never bouncy.
- Hover 200ms. Heading reveal 600ms, line by line from a mask, 80ms stagger.
- Page change: solid accent block wipes across, 900ms total. Grid lines draw top to bottom on first load.
- Menu: overlay slides down 600ms, links rise in order with 60ms stagger.
- prefers-reduced-motion: opacity fades only, 150ms.

## Content: projects
| no | slug     | name     | one line                                   | tags                 |
| 01 | bytehub  | ByteHUB  | Training & internship platform for students | Founder, Live product |
| 02 | saim-aus | Saim-AUS | Open-source authentication system           | Open source, Auth     |
| 03 | hey      | Hey      | Real-time messaging app                     | Real-time, Messaging  |
| 04 | nexusai  | NexusAI  | Multi-model AI platform                     | AI, Multi-model       |
Featured on Home: ByteHUB, Saim-AUS, NexusAI.
