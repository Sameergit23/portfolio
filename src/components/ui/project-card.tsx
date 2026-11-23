import { TransitionLink } from "@/components/transition/transition-link";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { ArrowIcon } from "./arrow-icon";
import { ProjectImage } from "./project-image";
import { ProjectTags } from "./project-tags";

/** Card widths on the page grid: full width below 768px, half to 1024px, a third above. */
const IMAGE_SIZES = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

/**
 * DESIGN.md project card: 16:10 surface box with the number top-left, then name,
 * "Case study →", one line and tags. The whole card links to /work/[slug]; hovering or
 * focusing it zooms the screenshot to 1.03.
 */
export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <article className={cn("group relative flex flex-col", className)}>
      <ProjectImage project={project} ratio="16/10" sizes={IMAGE_SIZES} zoomOnHover />
      <h3 className="mt-6 type-h3">
        {/* The ::after layer stretches the link over the card and carries the focus ring. */}
        <TransitionLink
          href={`/work/${project.slug}`}
          className="after:absolute after:inset-0 focus-visible:outline-hidden focus-visible:after:focus-ring"
        >
          {project.title}
          <span className="sr-only"> case study</span>
        </TransitionLink>
      </h3>
      <p
        aria-hidden="true"
        className="mt-2 flex items-center gap-2 type-label transition-colors group-hover:text-accent"
      >
        Case study
        <ArrowIcon className="size-3" />
      </p>
      <p className="mt-4 text-muted">{project.oneLine}</p>
      <ProjectTags tags={project.tags} className="mt-4" />
    </article>
  );
}
