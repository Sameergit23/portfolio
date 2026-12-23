import type { ComponentProps } from "react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { CardFilm } from "./card-film";
import { ImageBox } from "./image-box";

type ProjectImageProps = {
  project: Pick<Project, "no" | "cover">;
  /** 16:10 for cards and covers, 4:5 for the /work preview. */
  ratio: ComponentProps<typeof ImageBox>["ratio"];
  /** next/image `sizes`: how wide the box renders at each breakpoint. */
  sizes: string;
  /** Shown in the box until the project's cover is set. */
  placeholder?: string;
  /** The project number, top-left (DESIGN.md project card). */
  showNumber?: boolean;
  /** Load right away, for a cover at the top of a page. */
  eager?: boolean;
  /** A silent film that plays over the cover while the surrounding card is hovered. */
  film?: string;
  /** Zoom the screenshot slightly while the surrounding card is hovered or focused. */
  zoomOnHover?: boolean;
  className?: string;
};

/**
 * A project's cover screenshot in the image box, or a labelled placeholder until
 * frontmatter `cover.src` is set.
 */
export function ProjectImage({
  project,
  ratio,
  sizes,
  placeholder = "Screenshot",
  showNumber = true,
  eager = false,
  film,
  zoomOnHover = false,
  className,
}: ProjectImageProps) {
  const { cover } = project;

  return (
    <ImageBox
      src={cover.src}
      alt={cover.alt}
      ratio={ratio}
      sizes={sizes}
      placeholder={placeholder}
      eager={eager}
      zoomOnHover={zoomOnHover}
      className={className}
    >
      {film && <CardFilm src={film} />}
      {showNumber && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-4 left-4 type-label",
            // On a screenshot the number needs its own paper chip to stay readable.
            cover.src && "bg-paper px-2 py-1",
          )}
        >
          {project.no}
        </span>
      )}
    </ImageBox>
  );
}
