import { Suspense } from "react";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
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
      {projects.map((project, index) => (
        <div
          key={project.slug}
          className={`flex ${index === 0 ? "md:col-span-2" : ""} ${
            index === projects.length - 1 ? "md:col-span-2 xl:col-span-1" : ""
          }`}
        >
          <ProjectCard project={project} featured={index === 0} />
        </div>
      ))}
    </div>
  );
}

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
        <Suspense fallback={<ProjectsFallbackGrid />}>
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
