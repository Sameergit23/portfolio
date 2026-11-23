/**
 * Extra search words for the command palette (src/components/command), so it finds things by
 * what people might type rather than only by name: "cv" finds the résumé, "hire" finds
 * Services. Projects are searchable by their tags and one line automatically.
 */
export const pageKeywords: Record<string, string[]> = {
  "/": ["start", "index", "landing"],
  "/work": ["projects", "case studies", "portfolio"],
  "/about": ["bio", "timeline", "background", "me"],
  "/services": ["hire", "freelance", "pricing", "offer"],
  "/contact": ["email", "message", "hire", "form"],
  "/blog": ["posts", "writing", "articles"],
};

export const actions = {
  copyEmail: { label: "Copy email", keywords: ["email", "mail", "address", "clipboard"] },
  resume: { label: "Download résumé", keywords: ["resume", "cv", "pdf"] },
  theme: { label: "Toggle theme", keywords: ["dark", "light", "mode", "colour", "color"] },
  github: { label: "Open GitHub", keywords: ["code", "repositories", "source"] },
  linkedin: { label: "Open LinkedIn", keywords: ["profile", "network", "connect"] },
  ask: { label: "Ask about me", keywords: ["ai", "chat", "question", "assistant"] },
};
