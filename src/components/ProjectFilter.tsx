"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { categoriesInUse, projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

function toCategorySlug(category: string): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectFilterView({
  rawCategory,
  onSelect,
  animate,
}: {
  rawCategory: string | null;
  onSelect: (slug: string | null) => void;
  animate: boolean;
}) {
  const activeCategory = rawCategory
    ? categoriesInUse.find((cat) => toCategorySlug(cat) === rawCategory) ?? null
    : null;

  const isUnknownCategory = rawCategory !== null && activeCategory === null;

  const filteredProjects = isUnknownCategory
    ? []
    : activeCategory
      ? projects.filter((project) =>
          project.categories.includes(activeCategory)
        )
      : projects;

  return (
    <div>
      <div
        role="group"
        aria-label="Filter by category"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          aria-pressed={rawCategory === null}
          onClick={() => onSelect(null)}
          className={`pressable inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${
            rawCategory === null
              ? "bg-brand-deep text-white"
              : "border border-line bg-panel text-muted hover:border-brand-soft hover:text-white"
          }`}
        >
          {rawCategory === null && <CheckIcon />}
          <span>All ({projects.length})</span>
        </button>

        {categoriesInUse.map((category) => {
          const slug = toCategorySlug(category);
          const count = projects.filter((p) =>
            p.categories.includes(category)
          ).length;
          const isSelected = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(slug)}
              className={`pressable inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${
                isSelected
                  ? "bg-brand-deep text-white"
                  : "border border-line bg-panel text-muted hover:border-brand-soft hover:text-white"
              }`}
            >
              {isSelected && <CheckIcon />}
              <span>
                {category} ({count})
              </span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-4 text-sm text-muted">
        Showing {filteredProjects.length} of {projects.length} projects
      </p>

      {filteredProjects.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const noFilterActive = activeCategory === null && !isUnknownCategory;
            const isFeatured = noFilterActive && index === 0;
            const isLastUnfiltered =
              noFilterActive && index === filteredProjects.length - 1;
            return (
              <div
                key={project.slug}
                className={`${animate ? "project-card-enter " : ""}flex ${
                  isFeatured ? "md:col-span-2" : ""
                } ${isLastUnfiltered ? "md:col-span-2 xl:col-span-1" : ""}`}
              >
                <ProjectCard project={project} featured={isFeatured} />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-line bg-panel p-8 text-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            fill="none"
            className="h-12 w-12 text-brand-soft"
          >
            <rect
              x="6"
              y="10"
              width="36"
              height="28"
              rx="4"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M14 20h20M14 28h12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <h3 className="type-card mt-4 text-white">
            No projects in this category yet
          </h3>
          <p className="mt-2 max-w-[45ch] text-sm text-muted">
            Try clearing the category filter to browse all shipped case studies.
          </p>
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="pressable mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            Show all projects
          </button>
        </div>
      )}
    </div>
  );
}

export function ProjectFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [hasInteracted, setHasInteracted] = useState(false);
  const rawCategory = searchParams.get("category");

  function selectCategory(slug: string | null) {
    setHasInteracted(true);
    const href = slug ? `/projects?category=${slug}` : "/projects";
    router.replace(href, { scroll: false });
  }

  return (
    <ProjectFilterView
      rawCategory={rawCategory}
      onSelect={selectCategory}
      animate={hasInteracted}
    />
  );
}

export function ProjectFilterFallback() {
  return (
    <ProjectFilterView
      rawCategory={null}
      onSelect={() => {}}
      animate={false}
    />
  );
}
