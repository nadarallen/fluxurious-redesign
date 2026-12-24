import { ProjectVisual } from "@/components/ProjectVisual";
import { featuredProjects } from "@/data/projects";
import { ProjectReel } from "./ProjectReel";

export function FeaturedWork() {
  return (
    <ProjectReel
      items={featuredProjects.map((project) => ({
        slug: project.slug,
        name: project.name,
        summary: project.summary,
        categories: project.categories,
        visual: <ProjectVisual project={project} />,
      }))}
    />
  );
}
