# Project rules
- Read DESIGN.md before any UI work and follow it exactly. Never invent colours, fonts, radii or shadows.
- Use design tokens from tailwind config / CSS variables, never raw hex in components.
- Every page must work at 390px, 768px and 1440px widths.
- Semantic HTML: real <button>, <a href>, <label> for inputs, alt text, visible focus styles. Colour contrast 4.5:1 minimum.
- Never invent facts, numbers, clients or testimonials. Unknown content = a clear [FILL] placeholder.
- Content (projects, posts, services) lives in /content as MDX or TS data files, not hard-coded in components.
- Keep components small, typed, server components by default; "use client" only where needed.
- After each task: run lint + build, fix errors, then summarise what changed.

@AGENTS.md
