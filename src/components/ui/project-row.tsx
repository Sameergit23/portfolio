import { TransitionLink } from "@/components/transition/transition-link";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { ArrowIcon } from "./arrow-icon";
import { Grid } from "./grid";
import { ProjectTags } from "./project-tags";

// The row is "engaged" while hovered or while its link has keyboard focus (DESIGN.md hover,
// extended to the keyboard): it inverts to ink, the
// top rule growing down over it (wipe-down in globals.css). The arrow turns accent; the number turns paper
// like the rest of the text, because accent text on ink is under 4.5:1 in both themes (4.1 and
// 3.2). The arrow is an icon, which only needs 3:1.
const ROW_ENGAGED = "wipe wipe-down hover:text-paper has-[:focus-visible]:text-paper";
const TO_ACCENT = "group-hover:text-accent group-has-[:focus-visible]:text-accent";
const TO_PAPER = "group-hover:text-paper group-has-[:focus-visible]:text-paper";

// Placement from 1024px. Phones and tablets share one layout: number, then name over description.
const DESKTOP = {
  // Full width: No. | name (4 cols) | description (4) | tags (2) | arrow
  12: {
    grid: "",
    name: "",
    description: "lg:col-start-6 lg:row-start-1",
    tags: "lg:col-start-10",
    arrow: "lg:col-start-12",
  },
  // Beside the /work preview, in 8 page columns: No. | name (3) | description (2) | tags + arrow (2)
  8: {
    grid: "lg:grid-cols-8",
    name: "lg:col-span-3",
    description: "lg:col-span-2 lg:col-start-5 lg:row-start-1",
    tags: "lg:col-start-7 lg:pr-8",
    arrow: "lg:col-start-8",
  },
} as const;

type ProjectRowProps = {
  project: Project;
  /** Page columns the row spans from 1024px: 12 (full width) or 8 (beside the /work preview). */
  columns?: 8 | 12;
  /** The name's heading level. Defaults to h3. */
  headingAs?: "h2" | "h3";
  className?: string;
};

/**
 * DESIGN.md project row: number | name | one line | tags + arrow, laid on the page grid.
 * Hover or keyboard focus inverts the row (ink #F5F5F5 with #0A0A0A text in dark mode).
 * The whole row links to /work/[slug].
 */
export function ProjectRow({
  project,
  columns = 12,
  headingAs: Heading = "h3",
  className,
}: ProjectRowProps) {
  const desktop = DESKTOP[columns];

  return (
    <article
      className={cn(
        // The negative margin lets the inverted background bleed past the grid edges.
        "group relative -mx-2 px-2 transition-colors md:-mx-4 md:px-4",
        ROW_ENGAGED,
        className,
      )}
    >
      <Grid className={cn("items-baseline gap-y-2 border-t border-ink py-6", desktop.grid)}>
        <span
          aria-hidden="true"
          className={cn("col-start-1 row-start-1 type-label transition-colors", TO_PAPER)}
        >
          {project.no}
        </span>
        <Heading
          className={cn(
            "col-span-4 row-start-2 font-display text-[length:clamp(28px,22px_+_1.53vw,44px)] leading-[1.15] font-medium tracking-[-0.01em] md:col-start-2 md:row-start-1",
            desktop.name,
          )}
        >
          {/* The ::after layer stretches the link over the row and carries the focus ring. */}
          <TransitionLink
            href={`/work/${project.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-hidden focus-visible:after:focus-ring"
          >
            {project.title}
          </TransitionLink>
        </Heading>
        <p
          className={cn(
            "col-span-4 row-start-3 text-muted transition-colors md:col-start-2 md:row-start-2",
            TO_PAPER,
            desktop.description,
          )}
        >
          {project.oneLine}
        </p>
        {/* On tablet the tags span both rows, so wrapping tags don't push the description down. */}
        <ProjectTags
          tags={project.tags}
          invertWithGroup
          className={cn(
            "col-span-4 row-start-4 md:col-span-2 md:col-start-6 md:row-span-2 md:row-start-1 lg:row-span-1 lg:row-start-1",
            desktop.tags,
          )}
        />
        {/* The arrow also slides 4px right; with reduced motion it only changes colour. */}
        <ArrowIcon
          className={cn(
            "col-start-4 row-start-1 self-center justify-self-end transition-[color,translate] md:col-start-8",
            "motion-safe:group-hover:translate-x-1 motion-safe:group-has-[:focus-visible]:translate-x-1",
            TO_ACCENT,
            desktop.arrow,
          )}
        />
      </Grid>
    </article>
  );
}
