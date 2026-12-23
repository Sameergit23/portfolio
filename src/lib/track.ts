/**
 * Analytics events, sent to whichever tool the site runs: Umami or Vercel Web Analytics
 * (src/app/layout.tsx). With neither, nothing is sent. docs/ANALYTICS_SETUP.md lists every event.
 *
 * Never pass anything a visitor typed, or anything that identifies them: only an event's name
 * and which page, project or link it was about.
 */
export type TrackedEvent =
  | "article_click"
  | "article_read"
  | "booking_click"
  | "case_study_click"
  | "contact_click"
  | "email_click"
  | "form_error"
  | "form_start"
  | "form_success"
  | "github_click"
  | "linkedin_click"
  | "live_site_click"
  | "resume_download"
  | "service_click"
  | "share_click"
  | "whatsapp_click";

type Details = Record<string, string>;

type AnalyticsWindow = Window & {
  umami?: { track: (name: string, data?: Details) => void };
  va?: (event: "event", payload: { name: string; data?: Details }) => void;
};

export function track(name: TrackedEvent, data?: Details) {
  const page = window as AnalyticsWindow;
  try {
    page.umami?.track(name, data);
    page.va?.("event", { name, data });
  } catch {
    // Analytics must never break the page.
  }
}

/** The event a followed link stands for, or null for one that isn't counted. */
export function eventForLink(url: URL, from: string, bookingUrl: string | null): [TrackedEvent, Details] | null {
  const host = url.hostname.replace(/^www\./, "");
  if (url.protocol === "mailto:") return ["email_click", { from }];
  if (bookingUrl && url.href.startsWith(bookingUrl)) return ["booking_click", { from }];
  // The share links under an article: a WhatsApp share has no number, unlike a chat with Sameer.
  if (host === "x.com" || url.pathname.startsWith("/sharing/") || (host === "wa.me" && url.pathname === "/")) {
    return ["share_click", { from, to: host }];
  }
  if (host === "wa.me") return ["whatsapp_click", { from }];
  if (host === "github.com") return ["github_click", { from, link: url.pathname }];
  if (host === "linkedin.com") return ["linkedin_click", { from }];
  if (host === "bytehubnet.com") return ["live_site_click", { from }];
  if (url.origin !== window.location.origin) return null;

  const [, section, slug] = url.pathname.split("/");
  if (url.pathname.endsWith("/resume.pdf")) return ["resume_download", { from }];
  if (section === "work" && slug) return ["case_study_click", { from, project: slug }];
  if (section === "blog" && slug) return ["article_click", { from, article: slug }];
  if (section === "services" && url.hash) return ["service_click", { from, service: url.hash.slice(1) }];
  if (section === "contact") return ["contact_click", { from }];
  return null;
}
