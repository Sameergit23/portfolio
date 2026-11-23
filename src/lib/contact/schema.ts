import "server-only";
import { z } from "zod";
import { budgetRanges, projectTypes } from "@/content/contact";
import { contactFields, type ContactErrors, type ContactValues } from "./form";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(100, "Keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .max(254, "That email address is too long.")
    .pipe(z.email("Enter a valid email address, like name@example.com.")),
  projectType: z.enum(projectTypes, { error: "Choose a project type." }),
  budget: z.union([z.literal(""), z.enum(budgetRanges)], {
    error: "Choose a budget range from the list.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little about the project (10 characters or more).")
    .max(5000, "Keep the message under 5,000 characters."),
});

export type ContactMessage = z.infer<typeof contactSchema>;

/** Checks the submitted values; on failure, returns one message per field. */
export function validateContact(
  values: ContactValues,
): { ok: true; message: ContactMessage } | { ok: false; errors: ContactErrors } {
  const result = contactSchema.safeParse(values);
  if (result.success) return { ok: true, message: result.data };

  const { fieldErrors } = z.flattenError(result.error);
  const errors: ContactErrors = {};
  for (const field of contactFields) {
    const first = fieldErrors[field]?.[0];
    if (first) errors[field] = first;
  }
  return { ok: false, errors };
}
