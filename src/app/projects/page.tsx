import { Suspense } from "react";
import type { Metadata } from "next";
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
      <section className="pt-8 pb-6 md:pt-16 md:pb-10">
        <div className="mx-auto grid max-w-[76rem] gap-4 px-5 sm:px-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1 className="type-hero text-ink lg:col-span-8">
            Projects built in 4-week sprints
          </h1>
          <p className="type-lead max-w-[48ch] text-muted lg:col-span-4 lg:pb-2">
            Each case study shows the problem we started with, what we shipped, and how the four weeks unfolded.
          </p>
        </div>
      </section>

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
