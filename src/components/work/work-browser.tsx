"use client";

import { useState, type ReactNode, type SyntheticEvent } from "react";
import { Grid } from "@/components/ui/grid";
import type { Project } from "@/content/projects";
import { ProjectPreview } from "./project-preview";

type WorkBrowserProps = {
  projects: Project[];
  /** The table rows: one <li data-slug="…"> per project, rendered on the server. */
  children: ReactNode;
};

/**
 * /work's two-part layout from 1024px: the project table in 8 columns on the left and a
 * sticky preview in 4 on the right. The preview follows the row that's hovered or
 * keyboard-focused (the first project until then). Below 1024px it's hidden and each row
 * links straight to its case study.
 */
export function WorkBrowser({ projects, children }: WorkBrowserProps) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug);
  const active = projects.find((project) => project.slug === activeSlug) ?? projects[0];

  // Hover and focus events bubble up from the rows to the list.
  const follow = (event: SyntheticEvent) => {
    const slug = (event.target as Element).closest<HTMLElement>("[data-slug]")?.dataset.slug;
    if (slug && slug !== activeSlug) setActiveSlug(slug);
  };

  return (
    <Grid className="items-start gap-y-12">
      <div className="col-span-4 md:col-span-8">
        {/* Column labels for the table; the rows carry the same text, so it's hidden from screen readers. */}
        <Grid
          aria-hidden="true"
          className="hidden pb-3 type-label text-muted lg:grid lg:grid-cols-8"
        >
          <span>No.</span>
          <span className="col-span-3">Project</span>
          <span className="col-span-2">What it is</span>
          <span className="col-span-2">Tags</span>
        </Grid>
        <ul className="border-b border-ink" onPointerOver={follow} onFocus={follow}>
          {children}
        </ul>
      </div>
      {active && (
        <ProjectPreview
          project={active}
          className="hidden lg:sticky lg:top-8 lg:col-span-4 lg:block"
        />
      )}
    </Grid>
  );
}
