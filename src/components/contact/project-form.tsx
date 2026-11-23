"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { sendContactMessage } from "@/app/contact/actions";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { budgetRanges, contactPage, projectTypes } from "@/content/contact";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import {
  emptyContactValues,
  HONEYPOT_FIELD,
  initialContactState,
  type ContactField,
} from "@/lib/contact/form";

/** Inputs: surface fill and a 1px ink border (DESIGN.md); the border turns accent while invalid. */
const CONTROL =
  "block w-full border border-ink bg-surface px-4 type-body-lg text-ink aria-invalid:border-accent";

/** Ties a control to its inline error, so screen readers read the error with the field. */
function errorProps(name: ContactField, error: string | undefined) {
  return error ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};
}

type FieldProps = {
  name: ContactField;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
};

/** Label, control and inline error. The * is visual; the control's `required` is what screen readers hear. */
function Field({ name, label, required = false, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={name} className="type-label">
        {label}
        {required ? (
          <span aria-hidden="true"> *</span>
        ) : (
          <span className="text-muted"> (optional)</span>
        )}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${name}-error`} className="mt-2 flex gap-2">
          <span aria-hidden="true" className="mt-[0.55em] size-2 shrink-0 bg-accent" />
          {error}
        </p>
      )}
    </div>
  );
}

type SelectProps = {
  name: ContactField;
  options: readonly string[];
  defaultValue: string;
  required?: boolean;
  error?: string;
};

function Select({ name, options, defaultValue, required = false, error }: SelectProps) {
  return (
    <div className="relative">
      <select
        id={name}
        name={name}
        required={required}
        defaultValue={defaultValue}
        {...errorProps(name, error)}
        className={cn(CONTROL, "h-14 appearance-none pr-12")}
      >
        <option value="">Choose one</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ArrowIcon
        direction="down"
        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2"
      />
    </div>
  );
}

type ProjectFormProps = {
  /** id of the heading that names the form. */
  labelledBy: string;
  className?: string;
};

/**
 * The client enquiry form. It posts to a Server Action that validates with zod; until then
 * `noValidate` keeps the browser's own bubbles out of the way. Errors show under each field,
 * a status line announces the outcome, and focus moves to the first invalid field, or to the
 * result once the message is sent or fails.
 */
export function ProjectForm({ labelledBy, className }: ProjectFormProps) {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialContactState);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "invalid") {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    } else if (state.status === "failed" || state.status === "sent") {
      resultRef.current?.focus();
    }
  }, [state]);

  const errors = state.status === "invalid" ? state.errors : {};
  // After each response the form re-mounts (new key) with what was submitted as its defaults.
  const returned = state.status === "invalid" || state.status === "failed" ? state : null;
  const values = returned?.values ?? emptyContactValues;
  const errorCount = Object.keys(errors).length;
  const announcement = pending
    ? "Sending your message…"
    : errorCount > 0
      ? `Your message wasn’t sent: ${errorCount === 1 ? "1 field needs" : `${errorCount} fields need`} fixing.`
      : "";

  return (
    <div className={className}>
      {/* Progress and validation results. The sent and failed panels are read as they take focus. */}
      <p role="status" className="sr-only">
        {announcement}
      </p>

      {state.status === "sent" ? (
        <div ref={resultRef} tabIndex={-1} className="focus:outline-hidden">
          <h3 className="type-h3">{contactPage.success.heading}</h3>
          <p className="mt-4 type-body-lg">
            {contactPage.success.text} {contactPage.success.note}
          </p>
        </div>
      ) : (
        <form
          key={returned?.id ?? "new"}
          ref={formRef}
          action={formAction}
          noValidate
          aria-labelledby={labelledBy}
        >
          <p className="type-label text-muted">Fields marked * are required</p>
          <div className="mt-8 grid gap-x-6 gap-y-8 md:grid-cols-2">
            <Field name="name" label="Name" required error={errors.name}>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={100}
                defaultValue={values.name}
                {...errorProps("name", errors.name)}
                className={cn(CONTROL, "h-14")}
              />
            </Field>
            <Field name="email" label="Email" required error={errors.email}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                required
                maxLength={254}
                defaultValue={values.email}
                {...errorProps("email", errors.email)}
                className={cn(CONTROL, "h-14")}
              />
            </Field>
            <Field name="projectType" label="Project type" required error={errors.projectType}>
              <Select
                name="projectType"
                options={projectTypes}
                defaultValue={values.projectType}
                required
                error={errors.projectType}
              />
            </Field>
            <Field name="budget" label="Budget range" error={errors.budget}>
              <Select
                name="budget"
                options={budgetRanges}
                defaultValue={values.budget}
                error={errors.budget}
              />
            </Field>
            <Field
              name="message"
              label="Message"
              required
              error={errors.message}
              className="md:col-span-2"
            >
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                maxLength={5000}
                defaultValue={values.message}
                {...errorProps("message", errors.message)}
                className={cn(CONTROL, "min-h-40 resize-y py-4")}
              />
            </Field>
          </div>

          {/* Honeypot: hidden from people and screen readers and skipped by Tab, so only bots fill it in. */}
          <div aria-hidden="true" className="sr-only">
            <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
            <input
              id={HONEYPOT_FIELD}
              name={HONEYPOT_FIELD}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              defaultValue=""
            />
          </div>

          {state.status === "failed" && (
            <div
              ref={resultRef}
              tabIndex={-1}
              className="mt-10 border border-ink p-6 [overflow-wrap:anywhere] focus:outline-hidden"
            >
              <p className="font-medium">Your message wasn’t sent.</p>
              <p className="mt-2">
                {state.reason === "rate-limited"
                  ? "That’s more than 3 messages from your connection in an hour."
                  : "Something went wrong on my side."}{" "}
                Email me instead at <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>.
              </p>
            </div>
          )}

          <div className="mt-10">
            <Button
              type="submit"
              disabled={pending}
              arrow={pending ? false : "right"}
              className="w-full sm:w-auto"
            >
              {pending ? "Sending…" : "Send message"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
