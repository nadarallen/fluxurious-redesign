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
      className={`project-card group relative flex h-full w-full min-w-0 flex-col rounded-2xl border border-line bg-paper p-6 hover:border-gold focus-within:border-gold ${
        featured ? "lg:grid lg:grid-cols-2 lg:gap-8" : ""
      }`}
    >
      <div>
        <ProjectVisual project={project} />
        {featured && (
          <div className="mt-6 hidden lg:block">
            <p className="font-semibold text-ink">What we built</p>
            <ul className="mt-2 space-y-1.5 text-muted">
              {project.built.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-gold">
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
          className={`type-card mt-4 text-ink ${featured ? "lg:text-2xl" : ""}`}
        >
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-2xl hover:underline underline-offset-4 focus:outline-none focus-visible:after:outline-2 focus-visible:after:outline-gold focus-visible:after:outline-offset-2"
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
            <dt className="inline font-semibold text-ink">Problem: </dt>
            <dd className="inline text-muted">{project.problem}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-ink">Result: </dt>
            <dd className="inline text-muted">{project.result}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-ink">Timeline: </dt>
            <dd className="inline text-muted">{SPRINT_WEEKS} weeks</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-ink">Stack: </dt>
            <dd className="inline text-muted">{project.stack.join(", ")}</dd>
          </div>
        </dl>

        <p
          aria-hidden="true"
          className="type-label mt-auto inline-flex items-center gap-1.5 pt-6 text-gold"
        >
          Read case study
        </p>
      </div>
    </article>
  );
}
