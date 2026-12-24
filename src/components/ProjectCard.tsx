import Link from "next/link";
import type { Project } from "@/data/projects";
import { SPRINT_WEEKS } from "@/data/site";
import { Chip } from "@/components/ui";
import { ProjectVisual } from "@/components/ProjectVisual";

export function ProjectCard({
  project,
  headingLevel = "h3",
  featured = false,
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
  featured?: boolean;
}) {
  const Heading = headingLevel;
  const textSize = featured ? "text-sm lg:text-base" : "text-sm";

  return (
    <article
      className={`group relative flex h-full w-full min-w-0 flex-col rounded-2xl border border-line bg-panel p-6 transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-brand-soft focus-within:border-brand-soft ${
        featured ? "lg:grid lg:grid-cols-2 lg:gap-8" : ""
      }`}
    >
      <div>
        <ProjectVisual project={project} />
        {featured && (
          <div className="mt-6 hidden lg:block">
            <p className="font-semibold text-white">What we built</p>
            <ul className="mt-2 space-y-1.5 text-muted">
              {project.built.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-brand-soft">
                    &bull;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex h-full flex-col">
        <div className={`flex flex-wrap gap-2 ${featured ? "mt-5 lg:mt-0" : "mt-5"}`}>
          {project.categories.map((category) => (
            <Chip key={category}>{category}</Chip>
          ))}
        </div>

        <Heading
          className={`type-card mt-4 text-white ${featured ? "lg:text-2xl" : ""}`}
        >
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-2xl focus:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand-soft focus-visible:after:outline-offset-2"
          >
            {project.name}
          </Link>
        </Heading>

        <p className={`mt-2 max-w-[65ch] text-muted ${textSize}`}>
          {project.summary}
        </p>

        <dl
          className={`mt-5 space-y-2 border-t border-line pt-4 ${textSize}`}
        >
          <div>
            <dt className="inline font-semibold text-white">Problem: </dt>
            <dd className="inline text-muted">{project.problem}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-white">Result: </dt>
            <dd className="inline text-muted">{project.result}</dd>
          </div>
        </dl>

        <p className="mt-4 max-w-[65ch] text-sm text-muted">
          <span className="sr-only">Timeline: </span>
          {SPRINT_WEEKS} weeks &middot;{" "}
          <span className="sr-only">Stack: </span>
          {project.stack.join(", ")}
        </p>

        <p
          aria-hidden="true"
          className="type-label mt-auto inline-flex items-center gap-1.5 pt-6 text-brand-soft"
        >
          <span>Read case study</span>
          <span className="inline-block transition-transform duration-150 group-hover:translate-x-1">
            &rarr;
          </span>
        </p>
      </div>
    </article>
  );
}
