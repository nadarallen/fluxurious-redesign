import { Suspense } from "react";
import type { Metadata } from "next";
import { projects, RESULT_NOTE } from "@/data/projects";
import { CtaBand, PageHero, Section } from "@/components/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectFilter } from "@/components/ProjectFilter";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore web design, web development, app, and backend case studies shipped in focused four-week sprints.",
};

function ProjectsFallbackGrid() {
  return (
    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Projects built in four-week sprints"
        intro="Each case study shows the problem we started with, what we shipped, and how the four weeks unfolded."
        primaryAction={{ href: "/contact", label: "Start a project" }}
        secondaryAction={{ href: "/about#how-we-work", label: "How we work" }}
      />

      <Section title="Case studies">
        <p className="mb-6 text-sm text-muted">{RESULT_NOTE}</p>
        <Suspense fallback={<ProjectsFallbackGrid />}>
          <ProjectFilter />
        </Suspense>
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
