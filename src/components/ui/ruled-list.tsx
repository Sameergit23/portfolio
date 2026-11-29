import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Grid } from "./grid";

export type RuledListItem = {
  title: string;
  detail: ReactNode;
  /** Decoration shown after the title inside its h3, e.g. logos (Core stack). Its row becomes a `group/marks`. */
  marks?: ReactNode;
};

type RuledListProps = {
  items: RuledListItem[];
  className?: string;
};

/**
 * Numbered rows under 1px ink rules: index | title | one line of detail. Titles are h3s,
 * for a list under a section header. Below 768px the detail drops under the title.
 */
export function RuledList({ items, className }: RuledListProps) {
  return (
    <ol className={cn("border-b border-ink", className)}>
      {items.map(({ title, detail, marks }, index) => (
        <li key={title} className={marks ? "group/marks" : undefined}>
          <Grid className="items-baseline gap-y-2 border-t border-ink py-6">
            {/* The <ol> already conveys order; the visible index is decoration. */}
            <span aria-hidden="true" className="col-span-1 type-label">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="col-span-3 type-h3 lg:col-span-4">
              {title}
              {marks}
            </h3>
            <p className="col-span-3 col-start-2 type-body-lg md:col-span-4 md:col-start-5 lg:col-span-6 lg:col-start-6">
              {detail}
            </p>
          </Grid>
        </li>
      ))}
    </ol>
  );
}
