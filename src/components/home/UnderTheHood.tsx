import type { CSSProperties } from "react";
import { services } from "@/data/site";
import { DisciplineTabs, type Discipline } from "./DisciplineTabs";

const picks = [
  { slug: "ui-ux-design", label: "UI/UX design", icon: "design" },
  { slug: "frontend-development", label: "Frontend", icon: "frontend" },
  { slug: "backend-and-database", label: "Backend and database", icon: "backend" },
  { slug: "mobile-apps", label: "Mobile", icon: "mobile" },
  { slug: "full-stack-and-cloud", label: "Cloud", icon: "cloud" },
  { slug: "ai-agents-and-chatbots", label: "AI assistants", icon: "assistant" },
] as const;

const disciplines: Discipline[] = picks.flatMap(({ slug, label, icon }) => {
  const service = services.find((item) => item.slug === slug);
  return service ? [{ ...service, label, icon }] : [];
});

export function UnderTheHood() {
  return (
    <section className="py-[72px] md:py-32" aria-labelledby="hood-title">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <div className="mb-10 grid gap-4 md:mb-14 md:grid-cols-[7fr_5fr] md:items-end md:gap-12">
          <h2 id="hood-title" className="type-title text-ink" data-reveal>
            Under the hood
          </h2>
          <p className="type-lead max-w-[40ch] text-muted" data-reveal style={{ "--i": 1 } as CSSProperties}>
            Practical defaults that keep your product fast, accessible, and easy to maintain.
          </p>
        </div>
        <DisciplineTabs items={disciplines} />
      </div>
    </section>
  );
}
