import type { Metadata } from "next";
import { Card, Pill } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";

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

export default function ContactPage() {
  return (
    <section className="glow py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Pill className="mb-5">Contact</Pill>
          <h1 className="type-hero text-white">Start your project</h1>
          <p className="type-lead mt-4 max-w-[65ch] text-muted">
            Tell us what you are building and when you want to launch. We keep
            kickoff simple and reply with concrete next steps.
          </p>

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
