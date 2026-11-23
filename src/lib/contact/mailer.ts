import "server-only";
import { Resend } from "resend";
import type { ContactMessage } from "./schema";

/**
 * Resend's shared test sender. It only delivers to the address that owns the Resend account;
 * set CONTACT_FROM_EMAIL to an address on a domain you've verified in Resend for real use.
 */
const DEFAULT_FROM = "Portfolio contact form <onboarding@resend.dev>";

function formatMessage(message: ContactMessage): string {
  return [
    `Name: ${message.name}`,
    `Email: ${message.email}`,
    `Project type: ${message.projectType}`,
    `Budget: ${message.budget || "Not given"}`,
    "",
    message.message,
  ].join("\n");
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
    const { error } = await new Resend(apiKey).emails.send({
      from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
      to,
      replyTo: message.email,
      // Collapse whitespace so a crafted name can't add lines to the subject.
      subject: `Contact form: ${message.name.replace(/\s+/g, " ")} (${message.projectType})`,
      text: formatMessage(message),
    });
    if (!error) return "sent";
    console.error("[contact] Resend didn't send the message:", error);
  } catch (error) {
    console.error("[contact] Couldn't reach Resend:", error);
  }
  return "failed";
}
