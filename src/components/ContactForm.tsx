"use client";

import { useRef, useState } from "react";

interface FormErrors {
  fullName?: string;
  email?: string;
  details?: string;
}

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState("Full-stack web platform");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const detailsRef = useRef<HTMLTextAreaElement>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!details.trim()) {
      nextErrors.details = "Please share a few details about your project.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      if (nextErrors.fullName) {
        fullNameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else if (nextErrors.details) {
        detailsRef.current?.focus();
      }
      return;
    }

    setSubmitted(true);
  }

  const inputClass =
    "mt-2 block min-h-11 w-full rounded-xl border bg-panel px-4 py-2.5 text-base text-white placeholder:text-muted";
  const fieldClass = (invalid = false) =>
    `${inputClass} ${
      invalid
        ? "border-danger focus:border-danger"
        : "border-line-strong focus:border-brand-soft"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-panel p-6 sm:p-8"
    >
      <p className="mb-5 rounded-xl border border-line bg-ink px-4 py-3 text-sm text-muted">
        Demo form: nothing you type here is sent or saved.
      </p>
      <div className="space-y-5">
        <div>
          <label
            htmlFor="full-name"
            className="type-label block text-white"
          >
            Full name <span className="text-brand-soft">(required)</span>
          </label>
          <input
            ref={fullNameRef}
            id="full-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby="full-name-error"
            className={fieldClass(Boolean(errors.fullName))}
          />
          <p id="full-name-error" className="mt-1.5 min-h-6 text-sm text-danger">
            {errors.fullName}
          </p>
        </div>

        <div>
          <label htmlFor="email" className="type-label block text-white">
            Email <span className="text-brand-soft">(required)</span>
          </label>
          <input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            enterKeyHint="next"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby="email-error"
            className={fieldClass(Boolean(errors.email))}
          />
          <p id="email-error" className="mt-1.5 min-h-6 text-sm text-danger">
            {errors.email}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="type-label block text-white">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              enterKeyHint="next"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={fieldClass()}
            />
          </div>

          <div>
            <label htmlFor="company" className="type-label block text-white">
              Company
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              enterKeyHint="next"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className={fieldClass()}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="project-type"
            className="type-label block text-white"
          >
            Project type
          </label>
          <select
            id="project-type"
            name="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className={fieldClass()}
          >
            <option value="Design and prototype">Design and prototype</option>
            <option value="Full-stack web platform">
              Full-stack web platform
            </option>
            <option value="Mobile app">Mobile app</option>
            <option value="Combined web and mobile">
              Combined web and mobile
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="details" className="type-label block text-white">
            Project details <span className="text-brand-soft">(required)</span>
          </label>
          <textarea
            ref={detailsRef}
            id="details"
            name="details"
            rows={4}
            required
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            aria-invalid={Boolean(errors.details)}
            aria-describedby="details-error"
            className={`${fieldClass(Boolean(errors.details))} min-h-28 resize-y`}
          />
          <p id="details-error" className="mt-1.5 min-h-6 text-sm text-danger">
            {errors.details}
          </p>
        </div>

        <button
          type="submit"
          className="pressable inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-brand-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
        >
          Submit demo form
        </button>

        {submitted && (
          <p
            role="status"
            className="rounded-xl border border-brand-soft bg-ink px-4 py-3 text-sm text-white"
          >
            This is a demo form. Nothing was sent.
          </p>
        )}
      </div>
    </form>
  );
}
