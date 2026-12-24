"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { categoriesInUse, projects, type Category, type Project } from "@/data/projects";
import { SPRINT_WEEKS } from "@/data/site";
import { Icon } from "@/components/Icon";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectVisual } from "@/components/ProjectVisual";
import styles from "@/components/projects/projects.module.css";

type View = "grid" | "list";

interface Filters {
  category: string | null;
  query: string;
  view: View;
}

const toSlug = (category: string) => category.toLowerCase().replace(/\s+/g, "-");

/* Column spans for the seven cards after the featured one: no empty cell at any width. */
const rhythm = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-4",
  "lg:col-span-4",
  "md:col-span-2 lg:col-span-4",
];

function search(category: Category | null, unknown: boolean, query: string): Project[] {
  if (unknown) return [];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return projects.filter((project) => {
    if (category && !project.categories.includes(category)) return false;
    const text = [project.name, project.summary, project.sector, ...project.stack].join(" ").toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

function hrefFor({ category, query, view }: Filters): string {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (query) params.set("q", query);
  if (view === "list") params.set("view", "list");
  const text = params.toString();
  return text ? `/projects?${text}` : "/projects";
}

function Pill({ label, count, selected, onClick }: { label: string; count: number; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`pressable inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border py-1 pr-1.5 pl-4 text-sm font-semibold ${
        selected ? "foil border-gold text-ink" : "border-line bg-canvas text-muted hover:border-gold hover:text-ink"
      }`}
    >
      {label}
      <span
        className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 tabular-nums ${
          selected ? "bg-canvas text-ink" : "bg-tint text-ink"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function ViewButton({ label, pressed, onClick, children }: { label: string; pressed: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      onClick={onClick}
      className={`pressable inline-flex h-11 w-11 items-center justify-center rounded-full ${
        pressed ? "bg-ink text-canvas" : "text-muted hover:text-ink"
      }`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        {children}
      </svg>
    </button>
  );
}

function ListView({ items }: { items: Project[] }) {
  const columns = "md:grid-cols-[8rem_minmax(0,1.3fr)_minmax(0,0.7fr)_minmax(0,1.5fr)_5rem]";
  return (
    <div className="border-t border-line-strong">
      <div aria-hidden="true" className={`type-label hidden gap-6 border-b border-line px-3 py-3 text-ink md:grid ${columns}`}>
        <span />
        <span>Name</span>
        <span>Sector</span>
        <span>Stack</span>
        <span>Timeline</span>
      </div>
      <ul>
        {items.map((project) => (
          <li
            key={project.slug}
            className={`${styles.row} relative grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 border-b border-line px-1 py-4 sm:px-3 md:gap-x-6 ${columns}`}
          >
            <ProjectVisual project={project} className="row-span-4 self-start md:row-span-1 md:self-center" />
            <h3 className="type-card text-ink md:text-lg">
              <Link href={`/projects/${project.slug}`} data-cursor="View" className={`${styles.cardLink} scroll-mt-24 underline-offset-4 hover:underline`}>
                {project.name}
              </Link>
            </h3>
            <p className="text-sm text-muted">
              <span className="sr-only">Sector: </span>
              {project.sector}
            </p>
            <p className="text-sm text-muted">
              <span className="sr-only">Stack: </span>
              {project.stack.join(", ")}
            </p>
            <p className="text-sm text-muted">
              <span className="sr-only">Timeline: </span>
              {SPRINT_WEEKS} weeks
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FilterView({
  filters,
  text,
  animate,
  onType,
  onChange,
}: {
  filters: Filters;
  text: string;
  animate: boolean;
  onType: (value: string) => void;
  onChange: (next: Partial<Filters>) => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const category = categoriesInUse.find((item) => toSlug(item) === filters.category) ?? null;
  const unknown = filters.category !== null && category === null;
  const items = search(category, unknown, filters.query);
  const unfiltered = filters.category === null && filters.query === "";
  const enter = animate ? styles.enter : "";

  // The header's height changes with the notice wrapping, so the sticky bar measures it.
  useEffect(() => {
    const header = document.querySelector("header");
    const root = rootRef.current;
    if (!header || !root || !("ResizeObserver" in window)) return;
    const observer = new ResizeObserver(() => {
      root.style.setProperty("--filters-top", `${Math.floor(header.getBoundingClientRect().height)}px`);
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const searched = [filters.query && `"${filters.query}"`, category && `in ${category}`, unknown && `in "${filters.category}"`]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={rootRef} className="relative">
      <div className="max-lg:contents lg:sticky lg:top-[var(--filters-top,6.75rem)] lg:z-30 lg:flex lg:flex-wrap lg:items-center lg:justify-between lg:gap-3 lg:-mx-6 lg:bg-canvas lg:px-6 lg:py-3 lg:shadow-[inset_0_-1px_0_var(--color-line)]">
        <div className="flex items-center gap-2 lg:order-2 lg:ml-auto">
          <div className="relative min-w-0 flex-1 lg:w-56 lg:flex-none">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <Icon name="search" className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-gold" />
            <input
              id="project-search"
              type="search"
              value={text}
              onChange={(event) => onType(event.target.value)}
              placeholder="Search projects"
              autoComplete="off"
              enterKeyHint="search"
              className="h-12 w-full rounded-full border border-line-strong bg-canvas pr-3 pl-11 text-base text-ink placeholder:text-muted"
            />
          </div>
          <div role="group" aria-label="View" className="flex shrink-0 rounded-full border border-line-strong p-0.5">
            <ViewButton label="Grid view" pressed={filters.view === "grid"} onClick={() => onChange({ view: "grid" })}>
              <path d="M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h6v6h-6Z" />
            </ViewButton>
            <ViewButton label="List view" pressed={filters.view === "list"} onClick={() => onChange({ view: "list" })}>
              <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
            </ViewButton>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className={`${styles.pills} sticky top-[var(--filters-top,8rem)] z-30 -mx-5 mt-2 flex gap-2 overflow-x-auto bg-canvas px-5 py-2 sm:-mx-8 sm:px-8 lg:static lg:order-1 lg:m-0 lg:overflow-visible lg:p-0`}
        >
          <Pill label="All" count={projects.length} selected={filters.category === null} onClick={() => onChange({ category: null })} />
          {categoriesInUse.map((item) => (
            <Pill
              key={item}
              label={item}
              count={projects.filter((project) => project.categories.includes(item)).length}
              selected={category === item}
              onClick={() => onChange({ category: toSlug(item) })}
            />
          ))}
        </div>
      </div>

      <p aria-live="polite" className="py-3 text-sm text-muted">
        {items.length === 1 ? "Showing 1 project" : `Showing ${items.length} of ${projects.length} projects`}
      </p>

      {items.length === 0 ? (
        <div className={`${enter} rounded-3xl border border-line bg-paper px-6 py-16 text-center`}>
          <Icon name="search" className="mx-auto h-10 w-10 text-gold" />
          <h3 className="type-card mx-auto mt-4 max-w-[30ch] break-words text-ink">No projects match {searched}</h3>
          <p className="mx-auto mt-3 max-w-[46ch] text-muted">
            Try a project name, a sector such as Fitness, or a tool such as PostgreSQL.
          </p>
          <button
            type="button"
            onClick={() => onChange({ category: null, query: "" })}
            className="pressable foil mt-6 inline-flex min-h-12 items-center rounded-full px-6 font-semibold"
          >
            Show all projects
          </button>
        </div>
      ) : filters.view === "list" ? (
        <div key={`list-${items.map((p) => p.slug).join()}`} className={enter}>
          <ListView items={items} />
        </div>
      ) : (
        <div
          key={`grid-${items.map((p) => p.slug).join()}`}
          className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${unfiltered ? "lg:grid-cols-12" : ""}`}
        >
          {items.map((project, index) => (
            <div
              key={project.slug}
              className={`${enter} ${unfiltered ? (index === 0 ? "md:col-span-2 lg:col-span-12" : rhythm[index - 1]) : ""}`}
            >
              <ProjectCard project={project} featured={unfiltered && index === 0} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectFilter() {
  const router = useRouter();
  const params = useSearchParams();
  const filters: Filters = {
    category: params.get("category"),
    query: params.get("q") ?? "",
    view: params.get("view") === "list" ? "list" : "grid",
  };

  const [text, setText] = useState(filters.query);
  const [sent, setSent] = useState(filters.query);
  const [seen, setSeen] = useState(filters.query);
  const [animate, setAnimate] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const latest = useRef(filters);

  // Back, forward and links change the query from outside: follow them.
  if (filters.query !== seen) {
    setSeen(filters.query);
    if (filters.query !== sent) {
      setSent(filters.query);
      setText(filters.query);
    }
  }

  useEffect(() => {
    latest.current = { category: filters.category, query: filters.query, view: filters.view };
  }, [filters.category, filters.query, filters.view]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function apply(next: Partial<Filters>) {
    window.clearTimeout(timer.current);
    latest.current = { ...latest.current, ...next };
    setAnimate(true);
    setSent(latest.current.query);
    router.replace(hrefFor(latest.current), { scroll: false });
  }

  function type(value: string) {
    setText(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => apply({ query: value.trim() }), 250);
  }

  function change(next: Partial<Filters>) {
    // A click must not lose what is still waiting in the search box.
    const query = next.query ?? text.trim();
    if (next.query !== undefined) setText(next.query);
    apply({ ...next, query });
  }

  return <FilterView filters={filters} text={text} animate={animate} onType={type} onChange={change} />;
}

export function ProjectFilterFallback() {
  return (
    <FilterView
      filters={{ category: null, query: "", view: "grid" }}
      text=""
      animate={false}
      onType={() => {}}
      onChange={() => {}}
    />
  );
}
