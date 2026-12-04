import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { RISE_FROM } from "@/lib/motion";
import { Grid } from "./grid";

export type RuledListItem = {
  title: string;
  detail: ReactNode;
  /** Decoration shown after the title inside its h3, e.g. logos (Core stack). Its row becomes a `group/marks`. */
  marks?: ReactNode;
};

type RuledListProps = {
  items: RuledListItem[];
  /**
   * Rows rise in one after another when the list scrolls into view. Wrap the list in
   * <RiseInView>, which runs the animation (rows start from RISE_FROM).
   */
  riseIn?: boolean;
  /**
   * columns (default): title and detail side by side from 768px. stacked: the detail sits under
   * the title at every width, for long titles such as questions.
   */
  layout?: "columns" | "stacked";
  className?: string;
};

const TITLE = {
  columns: "col-span-3 type-h3 lg:col-span-4 lg:col-start-3",
  stacked: "col-span-3 type-h3 md:col-span-7 lg:col-span-8 lg:col-start-3",
};
const DETAIL = {
  columns:
    "col-span-3 col-start-2 type-body-lg md:col-span-4 md:col-start-5 lg:col-span-6 lg:col-start-7",
  stacked: "col-span-3 col-start-2 type-body-lg md:col-span-6 lg:col-span-7 lg:col-start-3",
};

/**
 * Numbered rows under 1px ink rules: index | title | one line of detail. Titles are h3s,
 * for a list under a section header. From 1024px the titles start on column 3, in line with
 * the section title; below 768px the detail drops under the title.
 */
export function RuledList({ items, riseIn = false, layout = "columns", className }: RuledListProps) {
  return (
    <ol className={cn("border-b border-ink", className)}>
      {items.map(({ title, detail, marks }, index) => (
        <li
          key={title}
          className={marks ? "group/marks" : undefined}
          {...(riseIn && { "data-motion": "", style: RISE_FROM })}
        >
          <Grid className="items-baseline gap-y-2 border-t border-ink py-6">
            {/* The <ol> already conveys order; the visible index is decoration. */}
            <span aria-hidden="true" className="col-span-1 type-label lg:col-span-2">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className={TITLE[layout]}>
              {title}
              {marks}
            </h3>
            <p className={DETAIL[layout]}>{detail}</p>
          </Grid>
        </li>
      ))}
    </ol>
  );
}
