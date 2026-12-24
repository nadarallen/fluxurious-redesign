import Link from "next/link";
import type { Project } from "@/data/projects";
import { SPRINT_WEEKS } from "@/data/site";
import { Chip } from "@/components/ui";
import { ProjectVisual } from "@/components/ProjectVisual";

export function ProjectCard({
  project,
  headingLevel = "h3",
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <article className="group relative flex flex-col rounded-2xl border border-line bg-panel p-6 transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-brand-soft focus-within:border-brand-soft">
      <ProjectVisual project={project} />

      <div className="mt-5 flex flex-wrap gap-2">
        {project.categories.map((category) => (
          <Chip key={category}>{category}</Chip>
        ))}
      </div>

      <Heading className="type-card mt-4 text-white">
        <Link
          href={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-2xl focus:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand-soft focus-visible:after:outline-offset-2"
        >
          {project.name}
        </Link>
      </Heading>

      <p className="mt-2 max-w-[65ch] text-sm text-muted">{project.summary}</p>

      <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
        <div>
          <dt className="inline font-semibold text-white">Problem: </dt>
          <dd className="inline text-muted">{project.problem}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-white">Result: </dt>
          <dd className="inline text-muted">{project.result}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-white">Timeline: </dt>
          <dd className="inline text-muted">{SPRINT_WEEKS} weeks</dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <Chip key={item}>{item}</Chip>
        ))}
      </div>

      <p
        aria-hidden="true"
        className="type-label mt-6 inline-flex items-center gap-1.5 text-brand-soft"
      >
        <span>Read case study</span>
        <span className="inline-block transition-transform duration-150 group-hover:translate-x-1">
          &rarr;
        </span>
      </p>
    </article>
  );
}
