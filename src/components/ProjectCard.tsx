import Link from "next/link";
import type { Project } from "@/data/projects";
import { SPRINT_WEEKS } from "@/data/site";
import { Spotlight } from "@/components/Spotlight";
import { backdrop, ProjectVisual } from "@/components/ProjectVisual";
import { Tilt3D } from "@/components/projects/Tilt3D";
import styles from "@/components/projects/projects.module.css";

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
  const ground = backdrop(project);
  const facts = [
    ["Problem", project.problem],
    ["Result", project.result],
    ["Timeline", `${SPRINT_WEEKS} weeks`],
    ["Stack", project.stack.join(", ")],
  ];

  const content = (
    <>
      <div className={`${styles.cardScene} ${ground.className}`} style={ground.style}>
        <ProjectVisual project={project} bare />
      </div>
      <div className={`flex min-w-0 flex-1 flex-col p-5 sm:p-7 ${featured ? "lg:px-9 lg:py-7" : ""}`}>
        <Heading className={`text-ink ${featured ? "type-card lg:text-[2.25rem] lg:leading-[1.15]" : "type-card"}`}>
          <Link
            href={`/projects/${project.slug}`}
            data-cursor="View"
            className={`${styles.cardLink} scroll-mt-24 underline-offset-4 hover:underline`}
          >
            {project.name}
          </Link>
        </Heading>
        <p className={`mt-3 max-w-[62ch] text-muted ${featured ? "text-base" : "text-sm"}`}>{project.summary}</p>
        <dl className="mt-5 text-sm">
          {facts.map(([term, value]) => (
            <div key={term} className="grid gap-x-4 border-t border-line py-2.5 min-[22.5rem]:grid-cols-[5rem_minmax(0,1fr)]">
              <dt className="font-semibold text-ink">{term}</dt>
              <dd className="text-muted">{value}</dd>
            </div>
          ))}
        </dl>
        <p aria-hidden="true" className="type-label mt-auto border-t border-line pt-4 text-gold">
          Read case study
        </p>
      </div>
    </>
  );

  return (
    <Tilt3D max={featured ? 7 : 3} className="h-full">
      {featured ? (
        <Spotlight className={`${styles.card} ${styles.featured} !isolation-auto`}>{content}</Spotlight>
      ) : (
        <article className={styles.card}>{content}</article>
      )}
    </Tilt3D>
  );
}
