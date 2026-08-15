# Sameer Akhtar — Portfolio

A bold, experimental multi-page portfolio built with plain **HTML, CSS & JavaScript** — no build step, no dependencies.

**Live:** _add your URL after hosting_

## Features

- **Kinetic hero** — the name splits per-letter, cascades in on load, floats gently, and reacts to the cursor with a magnetic vermillion wave.
- **Full-screen menu** — a menu button opens an animated overlay linking every page.
- **Aristide-style Gallery** — a dark, cinematic filmstrip of competitions/achievements with drag-scroll, grayscale→color hover, a "View" cursor, and a fullscreen lightbox.
- **Custom cursor, film-grain texture, marquee, hover-preview project rows, scroll reveals.**
- **Fully responsive** (verified to 375px) and **accessible** — reduced-motion support, keyboard focus states, aria labels.
- **SEO-ready** — Open Graph / Twitter cards, JSON-LD Person schema, sitemap & robots.

## Structure

```
├─ index.html        Home (kinetic hero)
├─ work.html         Projects
├─ about.html        Bio, skills, timeline, CV download
├─ gallery.html      Competitions & achievements (dark)
├─ contact.html      Contact + message form
├─ 404.html          Branded not-found page
├─ css/style.css     All styles
├─ js/main.js        All interactions (no libraries)
├─ assets/           avatar.jpeg, Sameer-Akhtar-CV.pdf
├─ robots.txt · sitemap.xml
└─ server.js         Tiny local preview server
```

## Run locally

```bash
node server.js
```

Then open <http://localhost:5177>. (Or just double-click `index.html`.)

## Customize

- **Text/links** live directly in the HTML files.
- **Projects**: edit the `.work-item` rows in `work.html` (swap `href="#"` for real links).
- **Gallery**: copy a `.g-tile` block in `gallery.html` and edit its `data-*` attributes; drop a photo into `.g-media`.
- **Colors/fonts**: CSS variables at the top of `css/style.css`.
- **Hero animation dials**: `heroKinetic` in `js/main.js` (`R`, `LIFT`).

## Before you deploy

Find-and-replace **`https://sameerakhtar.com`** with your real domain across all files
(used in the canonical / Open Graph tags, `sitemap.xml`, and `robots.txt`).

## Deploy (free)

- **GitHub Pages:** push to a repo → Settings → Pages → deploy from `main`.
- **Netlify:** drag the folder onto <https://app.netlify.com/drop>.

---

© Sameer Akhtar. Built with HTML · CSS · JS.
