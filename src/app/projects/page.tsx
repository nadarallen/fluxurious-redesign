import { Suspense } from "react";
import type { Metadata } from "next";
import { CtaBand, PageHero, Section } from "@/components/ui";
import {
  ProjectFilter,
  ProjectFilterFallback,
} from "@/components/ProjectFilter";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore web design, web development, app, and backend case studies shipped in focused four-week sprints.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Projects built in{" "}
            <span className="whitespace-nowrap">4-week</span> sprints
          </>
        }
        intro="Each case study shows the problem we started with, what we shipped, and how the four weeks unfolded."
        primaryAction={{ href: "/contact", label: "Start a project" }}
        secondaryAction={{ href: "/about#how-we-work", label: "How we work" }}
        compactBottom
      />

      <Section noTopPadding>
        <h2 className="sr-only">Case studies</h2>
        <Suspense fallback={<ProjectFilterFallback />}>
          <ProjectFilter />
        </Suspense>
        <p className="mt-6 text-sm text-muted">
          These case studies are illustrative, written for this assignment.
          Results are samples, not client data.
        </p>
      </Section>

      <Section>
        <CtaBand
          title="Have a product in mind?"
          text="Share your goals and we will map out a focused four-week sprint."
          primaryAction={{ href: "/contact", label: "Start a project" }}
          secondaryAction={{ href: "/about#how-we-work", label: "How we work" }}
        />
      </Section>
    </>
  );
}
