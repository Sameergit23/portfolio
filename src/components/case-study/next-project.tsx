import { TransitionLink } from "@/components/transition/transition-link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Container } from "@/components/ui/container";
import type { Project } from "@/content/projects";

/** The closing link of a case study: the next project in order, set big. */
export function NextProject({ project }: { project: Project }) {
  return (
    <Container className="pb-section">
      <TransitionLink href={`/work/${project.slug}`} className="group block border-t border-ink pt-4">
        <span className="flex justify-between gap-4 type-label">
          <span>Next project</span>
          <span aria-hidden="true">{project.no}</span>
        </span>
        <span className="mt-8 flex items-center gap-[0.2em] type-display transition-colors group-hover:text-accent">
          {project.title}
          <ArrowIcon className="size-[0.55em] stroke-[1.25]" />
        </span>
      </TransitionLink>
    </Container>
  );
}
