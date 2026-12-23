/**
 * The optional ways to reach Sameer, from the environment (.env.example). Each is null when it
 * isn't set, which hides its button; the enquiry form and email always work. Next.js fills the
 * values in at build time, so rebuild after changing one.
 */

/** The "Book a call" page, from NEXT_PUBLIC_BOOKING_URL (Cal.com, Calendly or similar). */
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

const WHATSAPP_GREETING = "Hi Sameer, I saw your website and I’d like to talk about a project.";

/** A WhatsApp chat with a first line written, from NEXT_PUBLIC_WHATSAPP_NUMBER. */
export function getWhatsAppUrl(): string | null {
  const value = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
  if (!value) return null;

  const digits = value.replace(/[\s+()-]/g, "");
  if (!/^\d{10,15}$/.test(digits)) {
    throw new Error("NEXT_PUBLIC_WHATSAPP_NUMBER must be a full number with its country code.");
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(WHATSAPP_GREETING)}`;
}
