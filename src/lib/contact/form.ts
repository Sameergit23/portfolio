// Shapes shared by the enquiry form (client) and its Server Action. No server code here.

/** The form's inputs, by name. The first three are required. */
export const contactFields = [
  "name",
  "email",
  "message",
  "company",
  "projectType",
  "currentSite",
  "budget",
  "timeline",
  "source",
] as const;

export type ContactField = (typeof contactFields)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

/**
 * What the Server Action returns. `values` comes back so the form keeps what was typed, and
 * each response gets a new `id` so the form re-mounts with those values (React resets a form
 * after its action runs, and on reset a <select> wouldn't keep its value).
 */
export type ContactFormState =
  | { status: "idle" }
  | { status: "invalid"; id: string; values: ContactValues; errors: ContactErrors }
  | { status: "failed"; id: string; values: ContactValues; reason: "rate-limited" | "unavailable" }
  | { status: "sent" };

export const initialContactState: ContactFormState = { status: "idle" };

export const emptyContactValues = Object.fromEntries(
  contactFields.map((field) => [field, ""]),
) as ContactValues;

/**
 * The hidden honeypot input. People never see it; bots that fill in every field do. The real
 * "Existing website" field is called currentSite, so this name stays a good bait.
 */
export const HONEYPOT_FIELD = "website";
