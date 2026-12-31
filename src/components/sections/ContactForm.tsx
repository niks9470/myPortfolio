"use client";

import { ArrowUpRight, Check, CircleAlert, LoaderCircle } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui/Button";
import { profile } from "@/data/portfolio";
import {
  contactFields,
  contactLimits,
  parseContact,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactResponse,
  type ContactValues,
} from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "not_configured" | "rate_limited" | "failed";

const failureText: Record<"not_configured" | "rate_limited" | "failed", string> = {
  not_configured: "Your message was not sent, because this form isn't connected to an inbox yet.",
  rate_limited: "Your message was not sent. There have been several attempts from your network, so try again in ten minutes.",
  failed: "Your message was not sent. Try again in a moment, or use the link below.",
};

const inputClass =
  "w-full rounded-2xl border border-line-strong bg-ink px-4 py-3.5 text-base text-fg transition-colors duration-200 hover:border-white/30 focus:border-violet focus:outline-none focus-visible:ring-2 focus-visible:ring-violet/50 aria-[invalid=true]:border-danger";

const fieldMeta: Record<ContactField, { label: string; type?: string; autoComplete?: string }> = {
  name: { label: "Name", autoComplete: "name" },
  email: { label: "Email", type: "email", autoComplete: "email" },
  subject: { label: "Subject" },
  message: { label: "Message" },
};

/** Used as a ref, so a result is never left below the fold. */
function bringIntoView(element: HTMLElement | null) {
  element?.scrollIntoView({ block: "nearest" });
}

function mailtoLink({ subject, message }: ContactValues) {
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitted, setSubmitted] = useState<ContactValues | null>(null);

  function showErrors(next: ContactErrors) {
    setErrors(next);
    setStatus("idle");
    const first = contactFields.find((field) => next[field]);
    if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = Object.fromEntries(new FormData(event.currentTarget));
    const values = parseContact(raw);
    const found = validateContact(values);
    if (Object.keys(found).length > 0) return showErrors(found);

    setErrors({});
    setSubmitted(values);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: raw.website }),
      });
      const result = (await response.json()) as ContactResponse;
      if (result.ok) {
        form.current?.reset();
        setStatus("sent");
      } else if (result.code === "invalid") {
        showErrors(result.errors);
      } else {
        setStatus(result.code);
      }
    } catch {
      setStatus("failed");
    }
  }

  function clearError(field: ContactField) {
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  const failed = status === "not_configured" || status === "rate_limited" || status === "failed";
  const sending = status === "sending";

  return (
    <form ref={form} onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {contactFields.map((field) => {
        const { label, type = "text", autoComplete } = fieldMeta[field];
        const error = errors[field];
        const shared = {
          id: `contact-${field}`,
          name: field,
          required: true,
          maxLength: contactLimits[field],
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `contact-${field}-error` : undefined,
          onChange: () => clearError(field),
        };
        return (
          <div key={field} className={field === "subject" || field === "message" ? "sm:col-span-2" : ""}>
            <label htmlFor={shared.id} className="mb-2 block text-sm">
              {label}
            </label>
            {field === "message" ? (
              <textarea {...shared} rows={5} className={`${inputClass} block min-h-36 resize-y`} />
            ) : (
              <input {...shared} type={type} autoComplete={autoComplete} className={inputClass} />
            )}
            {error && (
              <p id={`contact-${field}-error`} className="mt-2 text-sm text-danger">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div aria-hidden className="absolute -left-[999rem]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div role="status" className="sm:col-span-2 empty:hidden">
        {status === "sent" && (
          <p ref={bringIntoView} className="flex scroll-mb-28 gap-3 rounded-2xl border border-success/30 bg-success/[0.07] p-4">
            <Check className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
            Message sent. I&apos;ll reply to the email address you gave.
          </p>
        )}
        {failed && (
          <div ref={bringIntoView} className="flex scroll-mb-28 gap-3 rounded-2xl border border-danger/30 bg-danger/[0.07] p-4">
            <CircleAlert className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden />
            <div>
              <p>{failureText[status]}</p>
              {profile.email && submitted ? (
                <a href={mailtoLink(submitted)} className="mt-1 inline-block py-2 text-violet underline underline-offset-4">
                  Send it from your email app
                </a>
              ) : (
                <a
                  href={profile.socials.LinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block py-2 text-violet underline underline-offset-4"
                >
                  Message me on LinkedIn
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="sm:col-span-2">
        <button type="submit" disabled={sending} className={buttonClass("primary", "max-sm:w-full")}>
          {sending ? "Sending" : "Send message"}
          {sending ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden />
          ) : (
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          )}
        </button>
      </div>
    </form>
  );
}
