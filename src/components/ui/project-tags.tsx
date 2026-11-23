import { LIVE_PRODUCT_TAG } from "@/content/tags";
import { cn } from "@/lib/cn";
import { Tag } from "./tag";

type ProjectTagsProps = {
  tags: string[];
  /** Flip the tag colours while an ancestor `group` is hovered or holds keyboard focus (ProjectRow). */
  invertWithGroup?: boolean;
  className?: string;
};

/** A project's tags as a list; "Live product" renders filled (DESIGN.md). */
export function ProjectTags({ tags, invertWithGroup = false, className }: ProjectTagsProps) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {tags.map((tag) => {
        const filled = tag === LIVE_PRODUCT_TAG;
        return (
          <li key={tag}>
            <Tag
              variant={filled ? "filled" : "outline"}
              className={cn(
                invertWithGroup &&
                  "transition-colors group-hover:border-paper group-has-[:focus-visible]:border-paper",
                invertWithGroup &&
                  (filled
                    ? "group-hover:bg-paper group-hover:text-ink group-has-[:focus-visible]:bg-paper group-has-[:focus-visible]:text-ink"
                    : "group-hover:text-paper group-has-[:focus-visible]:text-paper"),
              )}
            >
              {tag}
            </Tag>
          </li>
        );
      })}
    </ul>
  );
}
