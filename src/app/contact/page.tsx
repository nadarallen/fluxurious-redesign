import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ContactRows } from "@/components/contact/ContactRows";
import { HeroShell } from "@/components/effects/HeroShell";
import { RiseText } from "@/components/effects/RiseText";
import { MethodLine } from "@/components/services/MethodLine";
import { SupportScene } from "@/components/support/SupportScene";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact | Fluxurious",
  description:
    "Start a 4-week product sprint or request a scope for your website, web app, or mobile app.",
};

const nextSteps = [
  {
    title: "We review your brief",
    detail: "We read your goals, timeline, and constraints within one business day.",
  },
  {
    title: "Short scoping call",
    detail: "A focused 25-minute call to align on what fits into a 4-week sprint.",
  },
  {
    title: "Written sprint plan",
    detail: "You receive a clear route map, deliverables list, and fixed start date.",
  },
];

export default function ContactPage() {
  return (
    <>
      <HeroShell>
        <section className="pt-12 pb-6 md:pt-16">
          <div className="mx-auto grid max-w-[76rem] items-center gap-6 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="type-hero max-w-[11ch] text-ink">
                <RiseText text="Start your project" />
              </h1>
              <p className="type-lead mt-6 max-w-[48ch] text-muted">
                Tell us what you are building and when you want to launch. We keep kickoff simple
                and reply with concrete next steps.
              </p>
            </div>
            <div className="lg:col-span-5">
              <SupportScene
                className="h-[17rem] w-full sm:h-[22rem] lg:h-[27rem]"
                label="Someone from the studio with a headset waves from a phone, with a greeting, a call, a letter and a booked date around them"
              />
            </div>
          </div>
        </section>
      </HeroShell>

      <section className="pt-8 pb-[72px] md:pb-32">
        <div className="mx-auto grid max-w-[76rem] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="type-title text-ink">Reach the studio directly</h2>
            <div className="mt-8">
              <ContactRows />
            </div>
            <p className="mt-5 max-w-[46ch] text-sm text-muted">
              These are Fluxurious Tech&apos;s own details, copied from their live site. Messages go
              to them, not to this demo.
            </p>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <Section title="What happens next" tone="paper">
        <MethodLine steps={nextSteps} />
      </Section>
    </>
  );
}
