"use server";

import { headers } from "next/headers";
import {
  contactFields,
  HONEYPOT_FIELD,
  type ContactFormState,
  type ContactValues,
} from "@/lib/contact/form";
import { deliverMessage } from "@/lib/contact/mailer";
import { allowSubmission } from "@/lib/contact/rate-limit";
import { validateContact } from "@/lib/contact/schema";
import { clientIp } from "@/lib/rate-limit";

function readValues(formData: FormData): ContactValues {
  const values = {} as ContactValues;
  for (const field of contactFields) {
    const value = formData.get(field);
    values[field] = typeof value === "string" ? value : "";
  }
  return values;
}

/**
 * The contact form's Server Action. Anyone can POST to it, so it trusts nothing: honeypot
 * first, then validation, then the rate limit (3 messages per IP per hour), then delivery.
 */
export async function sendContactMessage(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Only bots fill in the hidden field. Report success so they learn nothing, but drop it.
  const trap = formData.get(HONEYPOT_FIELD);
  if (trap !== null && trap !== "") {
    console.info("[contact] The honeypot field was filled in, so the message was dropped.");
    return { status: "sent" };
  }

  const values = readValues(formData);
  const id = crypto.randomUUID();
  const result = validateContact(values);
  if (!result.ok) return { status: "invalid", id, values, errors: result.errors };

  if (!allowSubmission(clientIp(await headers()))) {
    return { status: "failed", id, values, reason: "rate-limited" };
  }

  const delivery = await deliverMessage(result.message);
  if (delivery === "failed") return { status: "failed", id, values, reason: "unavailable" };
  return { status: "sent" };
}
