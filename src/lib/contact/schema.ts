import "server-only";
import { z } from "zod";
import { budgets, projectTypes, sources, timelines } from "@/content/contact";
import { contactFields, type ContactErrors, type ContactValues } from "./form";

/** An optional choice: one of the listed values, or left empty. */
const choice = <const T extends readonly [string, ...string[]]>(options: T) =>
  z.union([z.literal(""), z.enum(options)], { error: "Choose one from the list, or leave it empty." });

/** An optional web address. "example.com" is fine: people rarely type the https:// part. */
const website = z
  .string()
  .trim()
  .max(300, "That web address is too long.")
  .refine((value) => {
    if (value === "") return true;
    const address = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    return !/\s/.test(value) && URL.canParse(address) && new URL(address).hostname.includes(".");
  }, "Enter a web address like example.com, or leave it empty.");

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
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little about the project (10 characters or more).")
    .max(5000, "Keep the description under 5,000 characters."),
  company: z.string().trim().max(120, "Keep the company name under 120 characters."),
  projectType: choice(projectTypes),
  currentSite: website,
  budget: choice(budgets),
  timeline: choice(timelines),
  source: choice(sources),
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
