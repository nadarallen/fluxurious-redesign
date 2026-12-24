"use client";

import { ButtonLink } from "@/components/ui";

/** Shown inside the normal page frame when a page fails; technical details stay in the console. */
export default function PageError({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="py-20 md:py-28" role="alert">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h1 className="type-hero text-ink">This page did not load</h1>
        <p className="type-lead mt-4 max-w-[65ch] text-muted">
          Something went wrong on our side. Try again, or go back to the home page.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="pressable foil inline-flex min-h-12 items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-ink"
          >
            Try again
          </button>
          <ButtonLink href="/" variant="secondary">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
