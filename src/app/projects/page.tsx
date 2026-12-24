import { Suspense } from "react";
import type { Metadata } from "next";
import { RiseText } from "@/components/effects/RiseText";
import { HeroShell } from "@/components/effects/HeroShell";
import { CtaBand, Section } from "@/components/ui";
import { ProjectFilter, ProjectFilterFallback } from "@/components/ProjectFilter";
import { RESULT_NOTE } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore web design, web development, app, and backend case studies shipped in focused four-week sprints.",
};

export default function ProjectsPage() {
  return (
    <>
      <HeroShell>
      <section className="pt-8 pb-6 md:pt-16 md:pb-10">
        <div className="mx-auto grid max-w-[76rem] gap-4 px-5 sm:px-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1 className="type-hero text-ink lg:col-span-8">
            <RiseText text="Projects built in 4-week sprints" />
          </h1>
          <p className="type-lead max-w-[48ch] rounded-2xl bg-canvas text-muted shadow-[0_0_28px_22px_#fff] lg:col-span-4 lg:mb-2">
            Each case study shows the problem we started with, what we shipped, and how the four weeks unfolded.
          </p>
        </div>
      </section>
      </HeroShell>

      <section className="pb-[72px] md:pb-32">
        <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
          <h2 className="sr-only">Case studies</h2>
          <Suspense fallback={<ProjectFilterFallback />}>
            <ProjectFilter />
          </Suspense>
          <p className="mt-8 max-w-[62ch] text-sm text-muted">{RESULT_NOTE}</p>
        </div>
      </section>

      <Section noTopPadding>
        <div data-reveal>
          <CtaBand
            title="Have a product in mind?"
            text="Share your goals and we will map out a focused four-week sprint."
            primaryAction={{ href: "/contact", label: "Start a project" }}
            secondaryAction={{ href: "/about#how-we-work", label: "How we work" }}
          />
        </div>
      </Section>
    </>
  );
}
