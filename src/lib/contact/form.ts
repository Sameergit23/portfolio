// Shapes shared by the contact form (client) and its Server Action. No server code here.

/** The form's inputs, by name. */
export const contactFields = ["name", "email", "projectType", "budget", "message"] as const;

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

export const emptyContactValues: ContactValues = {
  name: "",
  email: "",
  projectType: "",
  budget: "",
  message: "",
};

/** The hidden honeypot input. People never see it; bots that fill in every field do. */
export const HONEYPOT_FIELD = "website";
