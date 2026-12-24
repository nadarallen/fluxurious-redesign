import type { Metadata } from "next";
import { Card } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact | Fluxurious",
  description:
    "Start a 4-week product sprint or request a scope for your website, web app, or mobile app.",
};

const nextSteps = [
  {
    step: "1",
    title: "We review your brief",
    detail: "We read your goals, timeline, and constraints within one business day.",
  },
  {
    step: "2",
    title: "Short scoping call",
    detail: "A focused 25-minute call to align on what fits into a 4-week sprint.",
  },
  {
    step: "3",
    title: "Written sprint plan",
    detail: "You receive a clear route map, deliverables list, and fixed start date.",
  },
];

const contactLinks = [
  { ...contact.phone, icon: "phone" },
  { ...contact.email, icon: "email" },
  { ...contact.whatsapp, icon: "whatsapp" },
];

export default function ContactPage() {
  return (
    <section className="glow py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="type-hero text-white">Start your project</h1>
          <p className="type-lead mt-4 max-w-[65ch] text-muted">
            Tell us what you are building and when you want to launch. We keep
            kickoff simple and reply with concrete next steps.
          </p>

          <div className="mt-8">
            <h2 className="type-card text-white">
              Contact the studio directly
            </h2>
            <ul className="mt-3 space-y-2">
              {contactLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target={item.icon === "whatsapp" ? "_blank" : undefined}
                    rel={
                      item.icon === "whatsapp"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex min-h-11 max-w-full items-center gap-3 text-white hover:underline underline-offset-4"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5 shrink-0"
                    >
                      {item.icon === "phone" ? (
                        <path
                          d="M5 3.5h3l2 5-2 1.5a15 15 0 0 0 6 6l1.5-2 5 2v3c0 1-1 2-2 2C10 21 3 14 3 5.5c0-1 1-2 2-2Z"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ) : item.icon === "email" ? (
                        <path
                          d="M3 6h18v12H3zM3 7l9 7 9-7"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ) : (
                        <path
                          d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                    </svg>
                    <span className="min-w-0 wrap-anywhere">
                      {item.label}
                      {item.icon === "whatsapp" && (
                        <span className="sr-only"> (opens in a new tab)</span>
                      )}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">
              These are Fluxurious Tech&apos;s own details, copied from their
              live site. Messages go to them, not to this demo.
            </p>
          </div>

          <div className="mt-10">
            <h2 className="type-card text-white">What happens next</h2>
            <ol className="mt-4 space-y-4">
              {nextSteps.map((item) => (
                <li key={item.step}>
                  <Card className="p-5">
                    <p className="type-label text-brand-soft">
                      Step {item.step}
                    </p>
                    <h3 className="mt-1 font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{item.detail}</p>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
