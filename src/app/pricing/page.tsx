import type { Metadata } from "next";
import {
  ButtonLink,
  Card,
  CtaBand,
  PageHero,
  Pill,
  Section,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing | Fluxurious",
  description:
    "Clear sprint pricing for design prototypes, full-stack web platforms, and mobile applications.",
};

const plans = [
  {
    name: "Design and prototype",
    audience: "For founders validating a flow or preparing a pitch.",
    price: "From ₹40,000",
    timeline: "3 to 7 days",
    featured: false,
    inclusions: [
      "Core user flow and information architecture",
      "High-contrast UI kit and design tokens",
      "Clickable desktop and mobile prototype",
      "Accessibility and contrast check",
      "Clean Figma handover",
    ],
  },
  {
    name: "Full-stack web platform",
    audience: "For teams launching a complete web product or SaaS.",
    price: "From ₹1,80,000",
    timeline: "One 4-week sprint",
    featured: true,
    inclusions: [
      "Technical spec, schema, and route map",
      "Responsive Next.js frontend and UI system",
      "Database, auth, and core API endpoints",
      "Payment or third-party webhook integration",
      "Weekly staging demos and QA pass",
      "Production deployment and repo handover",
    ],
  },
  {
    name: "Mobile app",
    audience: "For products that need iOS and Android in users' hands.",
    price: "From ₹2,20,000",
    timeline: "One 4-week sprint",
    featured: false,
    inclusions: [
      "Cross-platform React Native & Expo build",
      "Navigation, forms, and offline-friendly state",
      "Push notifications and deep linking",
      "Connected API and authentication",
      "TestFlight and internal APK builds",
      "Store submission checklist and handover",
    ],
  },
];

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

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Fixed-scope sprints with clear deliverables"
        intro="Pick the engagement that matches your stage, with no surprise retainers or open-ended billing."
        primaryAction={{ href: "/contact", label: "Start a project" }}
        secondaryAction={{ href: "/services", label: "Explore services" }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="rounded-xl border border-line bg-panel px-4 py-3 text-sm text-muted">
          Sample prices for this assignment, not the studio&apos;s real rates.
        </p>
      </div>

      <Section title="Sprint packages">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`flex flex-col justify-between ${
                plan.featured ? "border-brand-soft" : ""
              }`}
            >
              <div>
                <div className="mb-3 min-h-7">
                  {plan.featured && (
                    <Pill className="whitespace-nowrap">Recommended</Pill>
                  )}
                </div>
                <h3 className="type-card text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-muted">{plan.audience}</p>

                <div className="mt-6 border-y border-line py-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    From
                  </p>
                  <p className="type-figure mt-1 whitespace-nowrap text-white">
                    {plan.price.replace("From ", "")}
                  </p>
                  <p className="type-label mt-1 text-brand-soft">
                    {plan.timeline}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 text-sm text-muted">
                  {plan.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-brand-soft">
                        &bull;
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <ButtonLink
                  href="/contact"
                  variant={plan.featured ? "primary" : "secondary"}
                  className="w-full"
                >
                  Start a project
                </ButtonLink>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Scope"
        title="What changes the price"
        intro="Three things that move a project above the starting rate."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {priceFactors.map((factor) => (
            <Card key={factor.title}>
              <h3 className="type-card text-white">{factor.title}</h3>
              <p className="mt-2 max-w-[65ch] text-sm text-muted">
                {factor.detail}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <Card className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[65ch]">
            <Pill className="mb-3">Bundle</Pill>
            <h2 className="type-title text-white">
              Design, web, and mobile together
            </h2>
            <p className="type-lead mt-3 text-muted">
              Need a unified launch across web and mobile? We run them under one
              scope, one lead, and one shared design system.
            </p>
          </div>
          <ButtonLink href="/contact" variant="primary">
            Request a combined scope
          </ButtonLink>
        </Card>
      </Section>

      <Section>
        <CtaBand
          title="Have a specific scope in mind?"
          text="Send us a short brief and we will reply with a fixed timeline and breakdown."
          primaryAction={{ href: "/contact", label: "Start a project" }}
          secondaryAction={{ href: "/projects", label: "See our work" }}
        />
      </Section>
    </>
  );
}
