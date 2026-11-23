import type { ReactNode } from "react";
import { Grid } from "@/components/ui/grid";
import { TextLink } from "@/components/ui/text-link";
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
 * Case study meta: Role | Year | Stack | Links, each under a 1px ink rule. Four across from
 * 768px, 2 × 2 on phones. A [FILL] link shows as text, so it never becomes a broken href.
 */
export function ProjectMeta({ project }: { project: Project }) {
  const links = [
    { label: "Live site", href: project.liveUrl },
    { label: "Repository", href: project.repoUrl },
  ].filter(({ href }) => href !== "");

  return (
    <Grid as="dl" className="gap-y-6">
      <MetaItem term="Role">{project.role}</MetaItem>
      <MetaItem term="Year">{project.year}</MetaItem>
      <MetaItem term="Stack">
        <ul>
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </MetaItem>
      <MetaItem term="Links">
        {links.length === 0 ? (
          "—"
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
