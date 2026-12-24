import type { Metadata } from "next";
import Link from "next/link";
import {
  ButtonLink,
  Card,
  Chip,
  CtaBand,
  PageHero,
  Section,
} from "@/components/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { SprintTimeline } from "@/components/SprintTimeline";
import { featuredProjects } from "@/data/projects";
import { roadmap, testimonials } from "@/data/site";

export const metadata: Metadata = {
  title: "Digital Product Studio | Fluxurious",
  description:
    "Launch-ready websites, mobile apps, and backend systems delivered in focused 4-week sprints.",
};

const audiences = [
  "Early-stage founders",
  "Product teams",
  "Service businesses",
  "B2B SaaS",
  "Direct-to-consumer brands",
  "Internal operations",
];

const whatWeBuild = [
  {
    title: "Websites",
    description:
      "Fast, accessible marketing sites, storefronts, and web applications built with Next.js and TypeScript.",
    href: "/services#frontend-development",
    cta: "Explore web services",
  },
  {
    title: "Mobile apps",
    description:
      "Cross-platform iOS and Android apps with shared business logic, offline-friendly state, and native feel.",
    href: "/services#mobile-apps",
    cta: "Explore mobile services",
  },
  {
    title: "Backend systems",
    description:
      "Reliable APIs, relational data models, authentication, and payment integrations built to last.",
    href: "/services#backend-and-database",
    cta: "Explore backend services",
  },
];

const capabilities = [
  {
    title: "Type-safe by default",
    detail: "Strict TypeScript across frontend, APIs, and database schemas.",
  },
  {
    title: "Accessible interfaces",
    detail: "Keyboard navigation, semantic landmarks, and 4.5:1+ contrast.",
  },
  {
    title: "Responsive from 360px",
    detail: "Layouts tested from small phones up to wide desktop monitors.",
  },
  {
    title: "Clean repositories",
    detail: "Readable code, linted and formatted, with zero proprietary lock-in.",
  },
  {
    title: "Weekly staging demos",
    detail: "Working software reviewed together every week, not slide decks.",
  },
  {
    title: "Full handover",
    detail: "Source code, design tokens, and deployment notes belong to you.",
  },
];

const sprintSteps = roadmap.map((step) => ({
  week: `Week ${step.week} · ${step.theme}`,
  title: step.title,
  text: step.summary,
  outputs: step.outputs,
}));

function DashboardIllustration() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-line bg-panel p-5"
    >
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-soft" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <span className="type-label text-muted">Sprint 04 · Live</span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-line bg-ink p-3">
          <p className="text-xs text-muted">Velocity</p>
          <p className="mt-1 text-lg font-bold text-white">4 wks</p>
        </div>
        <div className="rounded-xl border border-line bg-ink p-3">
          <p className="text-xs text-muted">Checks</p>
          <p className="mt-1 text-lg font-bold text-brand-soft">100%</p>
        </div>
        <div className="rounded-xl border border-line bg-ink p-3">
          <p className="text-xs text-muted">Demos</p>
          <p className="mt-1 text-lg font-bold text-white">4 / 4</p>
        </div>
      </div>

      <svg
        viewBox="0 0 320 96"
        className="mt-4 h-24 w-full rounded-xl border border-line bg-ink p-2"
        fill="none"
      >
        <path
          d="M12 76 L68 58 L124 62 L180 36 L236 42 L304 18"
          stroke="#d8b4fe"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="180" cy="36" r="4" fill="#d8b4fe" />
        <circle cx="304" cy="18" r="5" fill="#ffffff" />
      </svg>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="Digital product studio"
        title={
          <>
            Launch-ready websites and apps in{" "}
            <span className="whitespace-nowrap">4-week</span> sprints
          </>
        }
        intro="We design, build, and ship focused web and mobile products with weekly working demos and clean code you own from day one."
        primaryAction={{ href: "/contact", label: "Start a project" }}
        secondaryAction={{ href: "/projects", label: "See our work" }}
        illustration={<DashboardIllustration />}
      />

      <Section title="Built for">
        <div className="flex flex-wrap gap-2.5">
          {audiences.map((audience) => (
            <Chip key={audience}>{audience}</Chip>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Capabilities"
        title="What we build"
        intro="Three core disciplines, led by one team from first scope to production launch."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {whatWeBuild.map((item) => (
            <Card key={item.title} className="flex flex-col justify-between">
              <div>
                <h3 className="type-card text-white">{item.title}</h3>
                <p className="mt-2 max-w-[65ch] text-sm text-muted">
                  {item.description}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href={item.href}
                  className="type-label inline-flex items-center gap-2 text-brand-soft transition-colors hover:text-white"
                >
                  {item.cta} <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Selected work"
        title="Featured projects"
        intro="Representative builds across web, mobile, and backend systems."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <div
              key={project.slug}
              className={`flex ${index === 0 ? "md:col-span-2" : ""}`}
            >
              <ProjectCard project={project} featured={index === 0} />
            </div>
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink href="/projects" variant="secondary">
            All projects
          </ButtonLink>
        </div>
      </Section>

      <Section
        eyebrow="Engineering"
        title="Under the hood"
        intro="Practical defaults that keep your product fast, accessible, and easy to maintain."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap) => (
            <Card key={cap.title}>
              <h3 className="type-card text-white">{cap.title}</h3>
              <p className="mt-2 max-w-[65ch] text-sm text-muted">
                {cap.detail}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Process"
        title="How we deliver"
        intro="One fixed four-week rhythm with a live staging review every week."
      >
        <SprintTimeline steps={sprintSteps} />
      </Section>

      <Section
        eyebrow="Feedback"
        title="What clients say"
        intro="Sample placeholder quotes included for this assignment."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name} className="flex flex-col justify-between">
              <p className="max-w-[65ch] text-sm text-muted">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-line pt-4">
                <p className="text-sm font-semibold text-white">{item.name}</p>
                <p className="text-xs text-muted">{item.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <CtaBand
          title="Ready to scope your 4-week sprint?"
          text="Share what you are building and we will reply with a clear plan, timeline, and next steps."
          primaryAction={{ href: "/contact", label: "Start a project" }}
          secondaryAction={{ href: "/pricing", label: "View pricing" }}
        />
      </Section>
    </>
  );
}
