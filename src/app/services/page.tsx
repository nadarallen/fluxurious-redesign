import type { Metadata } from "next";
import { RiseText } from "@/components/effects/RiseText";
import { Hardware3D } from "@/components/three-d/hardware/Hardware3D";
import { HeroShell } from "@/components/effects/HeroShell";
import { Accordion } from "@/components/Accordion";
import { Icon } from "@/components/Icon";
import { MethodLine } from "@/components/services/MethodLine";
import { ServiceScene } from "@/components/services/ServiceScene";
import { ServiceStack } from "@/components/services/ServiceStack";
import { ButtonLink, Chip, CtaBand, Section } from "@/components/ui";
import { faqs, services } from "@/data/site";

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

export default function ServicesPage() {
  return (
    <>
      <HeroShell>
      <section className="pt-12 pb-8 md:pt-16 md:pb-12">
        <div className="mx-auto grid max-w-[76rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="type-hero max-w-[15ch] text-ink"><RiseText text="Design, engineering, and launch under one roof" /></h1>
            <p className="type-lead mt-7 max-w-[52ch] text-muted">
              Eight focused capabilities you can combine into a single{" "}
              <span className="whitespace-nowrap">4-week</span> sprint or book as a standalone
              engagement.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/pricing" variant="secondary">
                See pricing
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Hardware3D
              view="board"
              eager
              className="relative h-[20rem] w-full sm:h-[26rem] lg:-mr-16 lg:h-[32rem] lg:w-[calc(100%+4rem)]"
              label="A black single-board computer with gold-plated chips, pins and ports"
            />
          </div>
        </div>
      </section>
      </HeroShell>

      <Section
        title="Eight core services"
        intro="Each service ends with a concrete deliverable you can ship and maintain."
      >
        <ServiceStack items={services.map(({ slug, name }) => ({ slug, name }))}>
          {services.map((service, index) => (
            <div key={service.slug} className="contents">
              <span
                id={service.slug}
                data-anchor
                className="block h-0 scroll-mt-[calc(var(--header-h,7rem)-4.25rem)] lg:scroll-mt-[calc(var(--header-h,7rem)-8rem+var(--i)*12px)]"
                style={{ "--i": index } as React.CSSProperties}
              />
              <article
                data-service
                aria-labelledby={`${service.slug}-name`}
                className="mb-8 flex flex-col rounded-3xl border border-line bg-canvas p-6 shadow-[0_-10px_24px_-20px_rgb(60_42_8/0.3)] sm:p-9"
              >
                <div className="grid flex-1 gap-8 xl:grid-cols-[minmax(0,1fr)_21rem]">
                  <div className="min-w-0">
                    <h3
                      id={`${service.slug}-name`}
                      className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-semibold tracking-tight text-ink"
                    >
                      {service.name}
                    </h3>
                    <p className="type-lead mt-4 max-w-[42ch] text-muted">{service.summary}</p>
                    <ul className="mt-6 space-y-3 text-ink">
                      {service.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3">
                          <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-gold" />
                          <span className="min-w-0">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex min-w-0 flex-col gap-4">
                    <div className="flex flex-1 items-center justify-center rounded-2xl bg-gradient-to-br from-paper to-tint p-3">
                      <ServiceScene slug={service.slug} className="h-auto w-full max-w-sm" />
                    </div>
                    <ul aria-label="Stack" className="flex flex-wrap gap-2">
                      {service.stack.map((tech) => (
                        <li key={tech}>
                          <Chip>{tech}</Chip>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-7 border-t border-line-strong/45 pt-5">
                  <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <strong className="font-semibold text-gold">You get</strong>
                    <span className="min-w-0 font-display text-lg font-semibold text-ink">{service.output}</span>
                  </p>
                </div>
              </article>
            </div>
          ))}
        </ServiceStack>
      </Section>

      <Section
        title="Five steps from brief to launch"
        intro="A predictable sequence that keeps decisions clear and feedback grounded in working software."
        tone="paper"
      >
        <div className="pt-4 md:pt-8">
          <MethodLine steps={methodSteps} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="lg:col-span-5">
            <h2 className="type-title text-ink">Common questions</h2>
            <p className="type-lead mt-5 max-w-[34ch] text-muted">
              Straight answers on timelines, ownership, and how we work together.
            </p>
          </div>
          <div data-reveal className="lg:col-span-7">
            <Accordion items={faqs.map((faq) => ({ title: faq.question, content: <p>{faq.answer}</p> }))} />
          </div>
        </div>
      </Section>

      <Section noTopPadding>
        <div data-reveal>
          <CtaBand
            title="Need help choosing the right mix?"
            text="Tell us what you want to launch and we will recommend the smallest scope that gets you there."
            primaryAction={{ href: "/contact", label: "Start a project" }}
            secondaryAction={{ href: "/projects", label: "See our work" }}
          />
        </div>
      </Section>
    </>
  );
}
