import { cn } from "@/lib/cn";

/** right: go somewhere. left: go back. down: download. up: back to the top. up-right: leaves the site. */
export type ArrowDirection = "right" | "left" | "down" | "up" | "up-right";

const ROTATION: Record<ArrowDirection, string | false> = {
  right: false,
  left: "rotate-180",
  down: "rotate-90",
  up: "-rotate-90",
  "up-right": "-rotate-45",
};

type ArrowIconProps = {
  direction?: ArrowDirection;
  className?: string;
};

/**
 * Square-cut arrow in currentColor, 16px by default; it re-enters when the link or button around
 * it is hovered or focused (arrow-enter in globals.css). Decorative, so hidden from assistive tech.
 */
export function ArrowIcon({ direction = "right", className }: ArrowIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
      className={cn("arrow-enter size-4 shrink-0", ROTATION[direction], className)}
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}
