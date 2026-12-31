/** Validation shared by the contact form and its API route. */

export const contactFields = ["name", "email", "subject", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactResponse =
  | { ok: true }
  | { ok: false; code: "invalid"; errors: ContactErrors }
  | { ok: false; code: "not_configured" | "rate_limited" | "failed" };

export const contactLimits: Record<ContactField, number> = {
  name: 80,
  email: 254,
  subject: 120,
  message: 4000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function parseContact(input: unknown): ContactValues {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const read = (field: ContactField) => {
    const value = source[field];
    return typeof value === "string" ? value.trim() : "";
  };
  return {
    name: read("name"),
    email: read("email"),
    // Subjects become an email header, so keep them on one line.
    subject: read("subject").replace(/\s+/g, " "),
    message: read("message"),
  };
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!values.email) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = "Enter a complete email address.";
  if (!values.subject) errors.subject = "Enter a subject.";
  if (values.message.length < 10) errors.message = "Write a message of at least 10 characters.";

  for (const field of contactFields) {
    if (values[field].length > contactLimits[field]) {
      errors[field] = `Keep this under ${contactLimits[field]} characters.`;
    }
  }
  return errors;
}
