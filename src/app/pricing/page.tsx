import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { HeroShell } from "@/components/effects/HeroShell";
import { RiseText } from "@/components/effects/RiseText";
import { Icon } from "@/components/Icon";
import { ScopeEstimator } from "@/components/pricing/ScopeEstimator";
import styles from "@/components/pricing/pricing.module.css";
import { Tilt3D } from "@/components/projects/Tilt3D";
import { ButtonLink, CtaBand, Section } from "@/components/ui";
import { comparison, formatRupees, plans } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Pricing | Fluxurious",
  description:
    "Clear sprint pricing for design prototypes, full-stack web platforms, and mobile applications.",
};

const priceFactors = [
  {
    title: "Number of user roles",
    detail:
      "A single customer-facing flow is faster than separate portals for admins, staff, and buyers.",
  },
  {
    title: "External integrations",
    detail:
      "Custom ERP, legacy webhooks, or multi-provider payments add integration and testing time.",
  },
  {
    title: "Data migration",
    detail:
      "Starting fresh is straightforward; importing and cleaning historical records takes extra care.",
  },
];

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "string") return <span className="text-ink">{value}</span>;
  return (
    <>
      <Icon name={value ? "check" : "close"} className={`h-5 w-5 ${value ? "text-gold" : "text-muted/60"}`} />
      <span className="sr-only">{value ? "Included" : "Not included"}</span>
    </>
  );
}

export default function PricingPage() {
  return (
    <>
      <HeroShell traces="full">
        <section className="pt-14 pb-14 md:pt-20 md:pb-20">
          <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <h1 className="type-hero max-w-[14ch] text-ink lg:col-span-8">
                <RiseText text="Fixed scope, fixed price, clear deliverables" />
              </h1>
              <div className="lg:col-span-4">
                <p className="type-lead max-w-[42ch] text-muted">
                  Pick the engagement that matches your stage, with no surprise retainers or
                  open-ended billing.
                </p>
                <p className="mt-4 text-sm font-semibold text-gold">
                  Sample prices for this assignment, not the studio&apos;s real rates.
                </p>
              </div>
            </div>

            <h2 className="sr-only">Sprint packages</h2>
            <div className={`${styles.plans} mt-14 md:mt-20`}>
              {plans.map((plan) => (
                <Tilt3D key={plan.slug} max={3} className={plan.featured ? styles.raised : ""}>
                  <article className={`${styles.plan} ${plan.featured ? styles.featured : ""}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
                    <img src={plan.picture} alt="" loading="lazy" width={1100} height={900} className={styles.picture} />
                    <h3 className="type-card text-ink">{plan.name}</h3>
                    {plan.featured && (
                      <p className="mt-1 text-sm font-semibold text-gold">Recommended for most launches</p>
                    )}
                    <p className="mt-2 text-[0.9375rem] text-muted">{plan.audience}</p>
                    <p className="mt-6 text-sm text-muted">From</p>
                    <p className="type-figure text-ink tabular-nums">{formatRupees(plan.price)}</p>
                    <p className="type-label mt-2 text-gold">{plan.timeline}</p>
                    <ul className="mt-6 mb-8 space-y-3 border-t border-line pt-6 text-[0.9375rem] text-ink">
                      {plan.inclusions.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-gold" />
                          <span className="min-w-0">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <ButtonLink
                      href="/contact"
                      variant={plan.featured ? "primary" : "secondary"}
                      className="mt-auto w-full"
                    >
                      Start a project
                    </ButtonLink>
                  </article>
                </Tilt3D>
              ))}
            </div>
          </div>
        </section>
      </HeroShell>

      <Section
        title="Build your own scope"
        intro="Choose a plan, switch on the extras, and watch the sample total change."
        tone="paper"
      >
        <ScopeEstimator />
      </Section>

      <Section title="Compare the plans">
        <div className={styles.scroller} role="region" aria-label="Plan comparison" tabIndex={0}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Feature</span>
                </th>
                {plans.map((plan) => (
                  <th key={plan.slug} scope="col" className="type-label text-ink" data-featured={plan.featured || undefined}>
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.feature}>
                  <th scope="row" className="font-semibold text-ink">
                    {row.feature}
                  </th>
                  {row.values.map((value, index) => (
                    <td key={plans[index].slug} data-featured={plans[index].featured || undefined}>
                      <Cell value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        title="What changes the price"
        intro="Three things that move a project above the starting rate."
        noTopPadding
      >
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {priceFactors.map((factor, index) => (
            <div
              key={factor.title}
              data-reveal
              style={{ "--i": index } as CSSProperties}
              className="border-t border-line-strong pt-6"
            >
              <h3 className="type-card text-ink">{factor.title}</h3>
              <p className="mt-3 max-w-[42ch] text-muted">{factor.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section noTopPadding>
        <CtaBand
          title="Need web and mobile together?"
          text="We run both under one scope, one lead, and one shared design system. Send a short brief and we will reply with a fixed timeline."
          primaryAction={{ href: "/contact", label: "Request a combined scope" }}
          secondaryAction={{ href: "/projects", label: "See our work" }}
        />
      </Section>
    </>
  );
}
