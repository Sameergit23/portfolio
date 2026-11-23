/**
 * The "Book a call" link from NEXT_PUBLIC_BOOKING_URL (a Cal.com or Calendly page, say), or
 * null when it isn't set, which hides the button. Next.js fills the value in at build time,
 * so set it in .env.local or the host's settings and rebuild (see .env.example).
 */
export function getBookingUrl(): string | null {
  // Must be written out in full: Next.js only inlines literal process.env.NEXT_PUBLIC_* reads.
  const value = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  if (!value) return null;

  const url = URL.canParse(value) ? new URL(value) : null;
  if (url?.protocol !== "https:" && url?.protocol !== "http:") {
    throw new Error(`NEXT_PUBLIC_BOOKING_URL must be an http(s) URL, got "${value}".`);
  }
  return url.href;
}
