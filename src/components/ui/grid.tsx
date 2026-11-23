import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type GridProps = HTMLAttributes<HTMLElement> & {
  /** Element to render. Defaults to div. */
  as?: "div" | "section" | "ul" | "ol" | "dl";
};

/**
 * The page grid (DESIGN.md › Grid and spacing): 4 columns with 16px gutters on mobile,
 * 8 with 20px from 768px, 12 with 24px from 1024px. Place children with col-span-*.
 */
export function Grid({ as: Tag = "div", className, ...props }: GridProps) {
  return (
    <Tag
      className={cn(
        "grid grid-cols-4 gap-x-4 md:grid-cols-8 md:gap-x-5 lg:grid-cols-12 lg:gap-x-6",
        className,
      )}
      {...props}
    />
  );
}
