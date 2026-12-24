import type { Metadata } from "next";
import { Card, Chip, CtaBand, PageHero, Section } from "@/components/ui";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Services | Fluxurious",
  description:
    "Eight focused product, design, engineering, and launch services delivered in 4-week sprints.",
};

const methodSteps = [
  {
    title: "Discovery",
    detail:
      "Align on goals, user flows, technical constraints, and the exact sprint scope.",
  },
  {
    title: "Design",
    detail:
      "Create high-contrast interfaces, design tokens, and responsive layouts.",
  },
  {
    title: "Build",
    detail:
      "Implement frontend, backend, and database layers with weekly staging demos.",
  },
  {
    title: "QA",
    detail:
      "Verify accessibility, 360px-to-desktop responsiveness, type safety, and edge cases.",
  },
  {
    title: "Launch",
    detail:
      "Deploy to production and hand over clean repositories and documentation.",
  },
];

const faqs = [
  {
    question: "How long does a project take?",
    answer:
      "A full product takes one 4-week sprint. Small pieces such as a landing page or prototype take 3 to 7 days.",
  },
  {
    question: "Do we own the source code and design files?",
    answer:
      "Yes. Everything we design and write belongs to you, delivered in a standard repository with setup notes.",
  },
  {
    question: "How do we track progress during the sprint?",
    answer:
      "We share a live staging preview every week so you can test real screens and give direct feedback.",
  },
  {
    question: "Can you work with an existing codebase?",
    answer:
      "Yes. We can audit, extend, or rebuild an existing web or mobile application after a short technical review.",
  },
  {
    question: "What happens if our scope changes mid-sprint?",
    answer:
      "We trade items of equal size within the sprint or queue new ideas for a follow-up sprint so launch stays on time.",
  },
  {
    question: "What do you need from us to get started?",
    answer:
      "A short brief covering your users, core workflows, and target launch window is enough for us to propose a plan.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Design, engineering, and launch under one roof"
        intro="Eight focused capabilities you can combine into a single 4-week sprint or book as a standalone engagement."
        primaryAction={{ href: "/contact", label: "Start a project" }}
        secondaryAction={{ href: "/pricing", label: "See pricing" }}
      />

      <Section
        eyebrow="What we offer"
        title="Eight core services"
        intro="Each service ends with a concrete deliverable you can ship and maintain."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <Card
              key={service.slug}
              className="flex flex-col justify-between scroll-mt-24"
            >
              <div id={service.slug}>
                <h3 className="type-card text-white">{service.name}</h3>
                <p className="mt-2 max-w-[65ch] text-sm text-muted">
                  {service.summary}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-muted">
                  {service.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-brand-soft">
                        &bull;
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {service.stack.map((tech) => (
                    <Chip key={tech}>{tech}</Chip>
                  ))}
                </div>
              </div>

              <p className="mt-5 border-t border-line pt-4 text-sm font-semibold text-brand-soft">
                You get: {service.output}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Method"
        title="Five steps from brief to launch"
        intro="A predictable sequence that keeps decisions clear and feedback grounded in working software."
      >
        <ol className="grid gap-4 md:grid-cols-5">
          {methodSteps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-line bg-panel p-6"
            >
              <p className="type-label text-brand-soft">Step {index + 1}</p>
              <h3 className="type-card mt-2 text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="FAQ"
        title="Common questions"
        intro="Straight answers on timelines, ownership, and how we work together."
      >
        <div className="space-y-3 max-w-[65ch]">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="rounded-2xl border border-line bg-panel p-5"
            >
              <summary className="cursor-pointer font-semibold text-white">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section>
        <CtaBand
          title="Need help choosing the right mix?"
          text="Tell us what you want to launch and we will recommend the smallest scope that gets you there."
          primaryAction={{ href: "/contact", label: "Start a project" }}
          secondaryAction={{ href: "/projects", label: "See our work" }}
        />
      </Section>
    </>
  );
}
