import type { ReactNode } from "react";
import { Grid } from "@/components/ui/grid";
import { ProjectTags } from "@/components/ui/project-tags";
import { TextLink } from "@/components/ui/text-link";
import { StackList } from "@/components/case-study/stack-list";
import { isFill } from "@/content/fill";
import type { Project } from "@/content/projects";

function MetaItem({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="col-span-2 border-t border-ink pt-3 lg:col-span-3">
      <dt className="type-label text-muted">{term}</dt>
      <dd className="mt-2">{children}</dd>
    </div>
  );
}

/**
 * Case study meta: Role | Year and status | Stack | Links, each under a 1px ink rule. Four across
 * from 1024px, 2 × 2 below. "Live site" shows only while the project is live. A [FILL] link
 * shows as text, so it never becomes a broken href.
 */
export function ProjectMeta({ project }: { project: Project }) {
  const links = [
    { label: "Live site", href: project.liveUrl },
    { label: "Repository", href: project.repoUrl },
  ].filter(({ href }) => href !== "");

  return (
    <Grid as="dl" className="gap-y-6">
      <MetaItem term="Role">{project.role}</MetaItem>
      <MetaItem term="Year">
        {project.year}
        <ProjectTags tags={project.tags.slice(0, 1)} className="mt-3" />
      </MetaItem>
      <MetaItem term="Stack">
        <StackList items={project.stack} />
      </MetaItem>
      <MetaItem term="Links">
        {links.length === 0 ? (
          "None public"
        ) : (
          <ul>
            {links.map(({ label, href }) => (
              <li key={label}>
                {isFill(href) ? (
                  <span className="text-muted">
                    {label}: {href}
                  </span>
                ) : (
                  <TextLink href={href} className="inline-flex min-h-11 items-center">
                    {label}
                  </TextLink>
                )}
              </li>
            ))}
          </ul>
        )}
      </MetaItem>
    </Grid>
  );
}
