import { Button } from "@/components/ui/button";
import { ProjectImage } from "@/components/ui/project-image";
import { ProjectTags } from "@/components/ui/project-tags";
import type { Project } from "@/content/projects";

type ProjectPreviewProps = {
  project: Project;
  className?: string;
};

/** The /work preview panel: 4:5 image box, name, one line, tags and a link to the case study. */
export function ProjectPreview({ project, className }: ProjectPreviewProps) {
  return (
    <aside aria-label="Project preview" className={className}>
      <ProjectImage project={project} ratio="4/5" sizes="(min-width: 1024px) 33vw, 100vw" />
      {/* Not a heading: it repeats the focused row's heading for sighted users. */}
      <p className="mt-6 type-h3">{project.title}</p>
      <p className="mt-2 text-muted">{project.oneLine}</p>
      <ProjectTags tags={project.tags} className="mt-4" />
      {/* Secondary, so it never sits on screen next to the footer's red "Start a project". */}
      <Button variant="secondary" arrow="right" href={`/work/${project.slug}`} className="mt-8">
        Open case study<span className="sr-only">: {project.title}</span>
      </Button>
    </aside>
  );
}
