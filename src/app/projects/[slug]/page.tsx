import { RiseText } from "@/components/effects/RiseText";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects, RESULT_NOTE, type Project } from "@/data/projects";
import { SPRINT_WEEKS } from "@/data/site";
import { Breadcrumbs, CtaBand, Section } from "@/components/ui";
import { Icon, type IconName } from "@/components/Icon";
import { backdrop, ProjectVisual } from "@/components/ProjectVisual";
import { DrawnTimeline } from "@/components/projects/DrawnTimeline";
import { ScrollStand } from "@/components/projects/ScrollStand";
import { Tilt3D } from "@/components/projects/Tilt3D";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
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

/* One icon for each of the three things built, in the order the data lists them. */
const builtIcons: Record<string, [IconName, IconName, IconName]> = {
  "bayside-sports": ["search", "commerce", "clarity"],
  "gym-website": ["clarity", "growth", "check"],
  "netwealth-india": ["clarity", "growth", "chat"],
  aarohan: ["design", "craft", "speed"],
  "student-dashboard": ["speed", "growth", "chat"],
  "gamers-tech-republic": ["check", "craft", "growth"],
  emergentos: ["ownership", "check", "clarity"],
  blingxbeyond: ["commerce", "craft", "mail"],
};

const shell = "mx-auto max-w-[76rem] px-5 sm:px-8";
const band = "grid gap-8 lg:grid-cols-12 lg:gap-12";

function Neighbour({ project, label }: { project: Project; label: "Previous" | "Next" }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-cursor="View"
      className="pressable group flex min-w-0 flex-col gap-4 rounded-3xl border border-line bg-canvas p-3 shadow-warm hover:border-gold"
    >
      <ProjectVisual project={project} />
      <span className="px-3 pb-2">
        <span className="type-card block font-display text-ink underline-offset-4 group-hover:underline">
          {label}: {project.name}
        </span>
        <span className="mt-1 block text-sm text-muted">{project.sector}</span>
      </span>
    </Link>
  );
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  // The two tiles wrap around, so the first and last studies also offer both.
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const ground = backdrop(project);
  const facts = [
    ["Sector", project.sector],
    ["Timeline", `${SPRINT_WEEKS} weeks`],
    ["Stack", project.stack.join(", ")],
    ["Categories", project.categories.join(", ")],
  ];

  return (
    <>
      <section className="pt-6 md:pt-10">
        <div className={shell}>
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: project.name }]} />
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1 className="type-hero min-w-0 break-words text-ink lg:col-span-7"><RiseText text={project.name} /></h1>
            <p className="type-lead max-w-[48ch] text-muted lg:col-span-5 lg:pb-2">{project.summary}</p>
          </div>

          {/* Capped by the window's height so the whole drawing fits under the header. */}
          <ScrollStand className="mx-auto mt-8 w-full max-w-[max(20rem,calc((100svh-9rem)*1.4545))] md:mt-12">
            <Tilt3D max={7}>
              <div
                className={`rounded-3xl border border-line shadow-warm [transform-style:preserve-3d] ${ground.className}`}
                style={ground.style}
              >
                <ProjectVisual project={project} bare />
              </div>
            </Tilt3D>
          </ScrollStand>

          <dl className="mt-10 grid border-y border-line sm:grid-cols-2 md:mt-16 lg:grid-cols-[1fr_1fr_1.6fr_1.6fr]">
            {facts.map(([term, value]) => (
              <div
                key={term}
                className="border-b border-line py-5 last:border-b-0 sm:odd:border-r sm:even:pl-6 sm:odd:pr-6 sm:[&:nth-child(3)]:border-b-0 lg:border-r lg:border-b-0 lg:px-6 lg:first:pl-0 lg:last:border-r-0"
              >
                <dt className="type-label text-gold">{term}</dt>
                <dd className="type-lead mt-1 text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-[72px] md:py-32">
        <div className={`${shell} ${band}`} data-reveal>
          <h2 className="type-title text-ink lg:col-span-4">The problem</h2>
          <p className="font-display text-[clamp(1.5rem,3.1vw,2.5rem)] leading-[1.28] font-medium tracking-[-0.02em] text-ink lg:col-span-8">
            {project.problem}
          </p>
        </div>
      </section>

      <section className="pb-[72px] md:pb-32">
        <div className={`${shell} ${band}`} data-reveal>
          <h2 className="type-title text-ink lg:col-span-4">What we built</h2>
          <ul className="border-t border-line-strong lg:col-span-8">
            {project.built.map((item, position) => (
              <li key={item} className="flex items-center gap-5 border-b border-line py-6 md:gap-8 md:py-8">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-tint text-gold">
                  <Icon name={builtIcons[project.slug]?.[position] ?? "check"} className="h-7 w-7" />
                </span>
                <p className="type-card min-w-0 font-display text-ink">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-[72px] md:py-32">
        <div className={`${shell} ${band}`}>
          <div className="lg:col-span-5">
            <h2 className="type-title max-w-[12ch] text-ink lg:sticky lg:top-40">How the 4 weeks went</h2>
          </div>
          <div className="lg:col-span-7">
            <DrawnTimeline items={project.timeline} />
          </div>
        </div>
      </section>

      <section className="py-[72px] md:py-32">
        <div className={shell} data-reveal>
          <h2 className="type-title text-ink">The result</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <p className="font-display text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.18] font-semibold tracking-[-0.025em] text-ink lg:col-span-9">
              {project.result}
            </p>
            <p className="max-w-[36ch] border-l-2 border-gold-mid pl-4 text-sm text-muted lg:col-span-3">{RESULT_NOTE}</p>
          </div>
        </div>
      </section>

      <section className="pb-[72px] md:pb-32">
        <div className={shell} data-reveal>
          <nav aria-label="Project navigation" className="grid gap-6 md:grid-cols-2">
            <Neighbour project={previous} label="Previous" />
            <Neighbour project={next} label="Next" />
          </nav>
        </div>
      </section>

      <Section noTopPadding>
        <div data-reveal>
          <CtaBand
            title="Want something like this?"
            text="Tell us what you are building and we will scope a focused four-week sprint."
            primaryAction={{ href: "/contact", label: "Start a project" }}
            secondaryAction={{ href: "/projects", label: "All projects" }}
          />
        </div>
      </Section>
    </>
  );
}
