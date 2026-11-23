import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  /** Element to render. Defaults to div. */
  as?: "div" | "section" | "header" | "footer" | "main" | "nav" | "article" | "aside";
};

/**
 * Centred page column (DESIGN.md › Grid and spacing): content up to 1344px wide,
 * side padding clamp(20px, 3.4vw, 48px). Content-box sizing keeps the 1344px for the
 * content itself, so don't add w-full.
 */
export function Container({ as: Tag = "div", className, ...props }: ContainerProps) {
  return <Tag className={cn("mx-auto box-content max-w-site px-page", className)} {...props} />;
}
