import "server-only";
import { createHash } from "node:crypto";
import { Resend } from "resend";
import type { ContactMessage } from "./schema";

/**
 * Resend's shared test sender. It only delivers to the address that owns the Resend account;
 * set CONTACT_FROM_EMAIL to an address on a domain you've verified in Resend for real use.
 */
const DEFAULT_FROM = "Portfolio contact form <onboarding@resend.dev>";

function formatMessage(message: ContactMessage): string {
  // The optional answers, only when given. One line each: a name or company can't add lines.
  const details = [
    ["Name", message.name],
    ["Email", message.email],
    ["Company", message.company],
    ["Project type", message.projectType],
    ["Existing website", message.currentSite],
    ["Budget", message.budget],
    ["Timeline", message.timeline],
    ["Found me through", message.source],
  ].filter(([, value]) => value !== "");
  return [
    ...details.map(([label, value]) => `${label}: ${value.replace(/\s+/g, " ")}`),
    "",
    message.message,
  ].join("\n");
}

/**
 * The same enquiry always gives the same key, and Resend sends a key once in 24 hours, so a
 * double click, a retry or a refreshed form can't email the same thing twice.
 */
function idempotencyKey(message: ContactMessage): string {
  return `contact-${createHash("sha256").update(JSON.stringify(message)).digest("hex")}`;
}

/**
 * Emails the message to CONTACT_TO_EMAIL through Resend, with Reply-To set to the sender.
 * Without RESEND_API_KEY or CONTACT_TO_EMAIL it logs the message instead. That counts as
 * delivered in development; in production it's a failure, so the visitor sees the email address.
 */
export async function deliverMessage(message: ContactMessage): Promise<"sent" | "logged" | "failed"> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    console.info(
      `[contact] RESEND_API_KEY or CONTACT_TO_EMAIL isn't set, so this message was logged, not emailed:\n${formatMessage(message)}`,
    );
    return process.env.NODE_ENV === "development" ? "logged" : "failed";
  }

  try {
    const { error } = await new Resend(apiKey).emails.send(
      {
        from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
        to,
        replyTo: message.email,
        // Collapse whitespace so a crafted name can't add lines to the subject.
        subject: `Enquiry: ${message.name.replace(/\s+/g, " ")} (${message.projectType || "no project type"})`,
        text: formatMessage(message),
      },
      { idempotencyKey: idempotencyKey(message) },
    );
    if (!error) return "sent";
    console.error("[contact] Resend didn't send the message:", error);
  } catch (error) {
    console.error("[contact] Couldn't reach Resend:", error);
  }
  return "failed";
}
