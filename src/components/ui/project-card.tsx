import { TransitionLink } from "@/components/transition/transition-link";
import type { Project } from "@/content/projects";
import { resultKinds } from "@/content/tags";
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
 * DESIGN.md project card: 16:10 cover with the number top-left, name, the problem, what Sameer
 * did, the result with the kind of evidence it is, stack and links. Hovering plays the project's
 * film over the cover. The whole card links to the case study; "Live site" (only while it's
 * live) and "GitHub" (only when public) sit above that link.
 */
export function ProjectCard({ project, className }: ProjectCardProps) {
  const { slug, title, problem, contribution, result, stack, tags, video, liveUrl, repoUrl } = project;
  const links = [
    { label: "Live site", href: liveUrl },
    { label: "GitHub", href: repoUrl },
  ].filter(({ href }) => href !== "");

  return (
    <article className={cn("group relative flex h-full flex-col", className)}>
      <ProjectImage project={project} ratio="16/10" sizes={IMAGE_SIZES} film={video?.smallSrc} zoomOnHover />
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h3 className="type-h3">
          {/* The ::after layer stretches the link over the card and carries the focus ring. */}
          <TransitionLink
            href={`/work/${slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-hidden focus-visible:after:focus-ring"
          >
            {title}
            <span className="sr-only"> case study</span>
          </TransitionLink>
        </h3>
        <ProjectTags tags={tags.slice(0, 1)} />
      </div>
      <p className="mt-3 font-medium">{problem}</p>
      <dl className="mt-4 border-b border-ink">
        {[
          ["My part", contribution],
          [resultKinds[result.kind], result.text],
          ["Stack", stack.slice(0, 5).join(", ")],
        ].map(([term, detail]) => (
          <div key={term} className="border-t border-ink py-3">
            <dt className="type-label text-muted">{term}</dt>
            <dd className="mt-1">{detail}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-2">
        <p
          aria-hidden="true"
          className="flex min-h-11 items-center gap-2 type-label transition-colors group-hover:text-accent"
        >
          <span className="relative draw-line">Case study</span>
          <ArrowIcon className="size-3" />
        </p>
        {links.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="relative z-10 inline-flex min-h-11 items-center gap-2 type-label underline underline-offset-4 transition-colors hover:text-accent"
          >
            {label}
            <span className="sr-only">: {title}</span>
            <ArrowIcon direction="up-right" className="size-3" />
          </a>
        ))}
      </div>
    </article>
  );
}
