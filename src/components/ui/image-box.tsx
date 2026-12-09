import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const RATIO = {
  "16/10": "aspect-[16/10]",
  "4/5": "aspect-[4/5]",
} as const;

type ImageBoxProps = {
  /** Image in public/, e.g. "/images/about/sameer-akhtar-profile.jpg". Empty shows the placeholder label instead. */
  src: string;
  alt: string;
  ratio: keyof typeof RATIO;
  /** next/image `sizes`: how wide the box renders at each breakpoint. */
  sizes: string;
  /** Mono label inside the box until there's an image, e.g. "Photo". */
  placeholder: string;
  /** Which part of the image the crop keeps: the middle (default) or the top, for a head and shoulders. */
  focus?: "center" | "top";
  /** Load right away, for an image at the top of a page. */
  eager?: boolean;
  /** Zoom the contents to 1.03 while an ancestor `group` is hovered or holds keyboard focus. */
  zoomOnHover?: boolean;
  /** Overlays inside the box, e.g. a project number. */
  children?: ReactNode;
  className?: string;
};

/**
 * DESIGN.md image slot: a 1px-bordered surface box that crops an image to its ratio, or shows
 * a mono label until there is one.
 */
export function ImageBox({
  src,
  alt,
  ratio,
  sizes,
  placeholder,
  focus = "center",
  eager = false,
  zoomOnHover = false,
  children,
  className,
}: ImageBoxProps) {
  // Transform only, clipped by the box; reduced motion leaves it still (motion-safe:).
  const zoom =
    zoomOnHover &&
    "transition-transform motion-safe:group-hover:scale-[1.03] motion-safe:group-has-[:focus-visible]:scale-[1.03]";

  return (
    <div className={cn("relative overflow-hidden border border-ink bg-surface", RATIO[ratio], className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : undefined}
          fetchPriority={eager ? "high" : undefined}
          className={cn("object-cover", focus === "top" && "object-top", zoom)}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn("absolute inset-0 grid place-items-center type-label text-muted", zoom)}
        >
          {placeholder}
        </span>
      )}
      {children}
    </div>
  );
}
