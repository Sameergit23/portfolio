import Image from "next/image";
import { cn } from "@/lib/cn";

type FigureProps = {
  /** Image in public/, e.g. "/work/bytehub/flow.png". Leave it out for a placeholder slot. */
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  caption?: string;
  /** Text inside the placeholder slot, e.g. "Architecture diagram". */
  label?: string;
  /** Set the caption in mono (posts) instead of muted body text (case studies). */
  monoCaption?: boolean;
};

/**
 * A full-width image or diagram in a case study or post (use it in MDX as <Figure … />).
 * Without a src it renders a 16:9 surface slot, so the layout is ready before the image exists.
 */
export function Figure({
  src,
  alt,
  width,
  height,
  caption,
  label = "Image",
  monoCaption = false,
}: FigureProps) {
  if (src && (!alt || !width || !height)) {
    throw new Error(`<Figure src="${src}"> needs alt, width and height.`);
  }

  return (
    <figure className="col-span-full">
      {src ? (
        <Image
          src={src}
          alt={alt ?? ""}
          width={width}
          height={height}
          sizes="(min-width: 1440px) 1344px, 100vw"
          className="h-auto w-full border border-ink"
        />
      ) : (
        <div className="grid aspect-video place-items-center border border-ink bg-surface">
          <span className="type-label text-muted">{label}</span>
        </div>
      )}
      {caption && (
        <figcaption className={cn("mt-4 text-muted", monoCaption && "type-label normal-case")}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
