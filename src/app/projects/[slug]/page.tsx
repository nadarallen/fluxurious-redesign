import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects, RESULT_NOTE } from "@/data/projects";
import { SPRINT_WEEKS } from "@/data/site";
import {
  Breadcrumbs,
  Card,
  Chip,
  CtaBand,
  Section,
} from "@/components/ui";
import { ProjectVisual } from "@/components/ProjectVisual";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const previousProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <>
      <section className="glow py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Projects", href: "/projects" },
              { label: project.name },
            ]}
          />

          <div className="mt-4 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="type-hero text-white">{project.name}</h1>
              <p className="type-lead mt-4 max-w-[65ch] text-muted">
                {project.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.categories.map((category) => (
                  <Chip key={category}>{category}</Chip>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <ProjectVisual project={project} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
          <aside className="lg:col-span-4 lg:order-last lg:sticky lg:top-24">
            <Card>
              <h2 className="type-card text-white">Project facts</h2>
              <dl className="mt-4 space-y-4 border-t border-line pt-4 text-sm">
                <div>
                  <dt className="font-semibold text-white">Sector</dt>
                  <dd className="mt-1 text-muted">{project.sector}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Timeline</dt>
                  <dd className="mt-1 text-muted">{SPRINT_WEEKS} weeks</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Stack</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <Chip key={item}>{item}</Chip>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Type</dt>
                  <dd className="mt-1 text-muted">
                    {project.categories.join(", ")}
                  </dd>
                </div>
              </dl>
            </Card>
          </aside>

          <div className="space-y-12 lg:col-span-8">
            <div>
              <h2 className="type-title text-white">The problem</h2>
              <p className="type-lead mt-4 max-w-[65ch] text-muted">
                {project.problem}
              </p>
            </div>

            <div>
              <h2 className="type-title text-white">What we built</h2>
              <ul className="mt-4 space-y-3 text-muted">
                {project.built.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-brand-soft">
                      &bull;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="type-title mb-6 text-white">
                How the 4 weeks went
              </h2>
              <ol className="divide-y divide-line border-y border-line">
                {project.timeline.map((item) => (
                  <li
                    key={item.week}
                    className="flex flex-col gap-2 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <span className="type-label w-20 shrink-0 text-brand-soft">
                      Week {item.week}
                    </span>
                    <span className="text-muted">{item.work}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="type-title text-white">The result</h2>
              <p className="type-lead mt-4 max-w-[65ch] text-muted">
                {project.result}
              </p>
              <p className="mt-4 text-sm text-muted">{RESULT_NOTE}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav
            aria-label="Project navigation"
            className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8"
          >
            {previousProject ? (
              <Link
                href={`/projects/${previousProject.slug}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-panel px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-brand-soft"
              >
                <span aria-hidden="true">&larr;</span>
                <span>{previousProject.name}</span>
              </Link>
            ) : (
              <span />
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-panel px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-brand-soft"
              >
                <span>{nextProject.name}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </section>

      <Section>
        <CtaBand
          title="Want something like this?"
          text="Tell us what you are building and we will scope a focused four-week sprint."
          primaryAction={{ href: "/contact", label: "Start a project" }}
          secondaryAction={{ href: "/projects", label: "All projects" }}
        />
      </Section>
    </>
  );
}
