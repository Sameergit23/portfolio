import { Grid } from "@/components/ui/grid";
import { ProjectCard } from "@/components/ui/project-card";
import { ProjectRow } from "@/components/ui/project-row";
import { featuredProjects, projects } from "@/content/projects";
import { SgSection } from "../_components/sg";

export function ProjectsSection() {
  return (
    <SgSection
      number="09"
      title="Projects"
      intro="Both read a typed Project from src/content/projects.ts. Each card and row is a single link to /work/[slug]; those pages don’t exist yet, so the links 404 for now."
    >
      <p className="type-label">ProjectCard · featured</p>
      <Grid as="ul" className="mt-6 gap-y-12">
        {featuredProjects.map((project) => (
          <li key={project.slug} className="col-span-4">
            <ProjectCard project={project} />
          </li>
        ))}
      </Grid>
      <Grid className="mt-12 gap-y-6 border-t border-ink pt-8">
        <div className="col-span-4">
          <p className="type-label text-muted">Focus visible</p>
          {/* inert: a still picture of the focus state, skipped by Tab and screen readers. */}
          <div inert className="mt-4">
            <ProjectCard project={featuredProjects[0]} className="focus-ring" />
          </div>
        </div>
        <div className="col-span-4 lg:col-span-8">
          <p className="type-label text-muted">Hover</p>
          <p className="mt-4">
            The “Case study” label turns accent and underlines from the left as its arrow re-enters.
            The whole card is the link, so the focus ring wraps the card.
          </p>
        </div>
      </Grid>

      <p className="mt-24 type-label">ProjectRow · all projects</p>
      <ul className="mt-6 border-b border-ink">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectRow project={project} />
          </li>
        ))}
      </ul>
      <Grid className="mt-12 gap-y-6 border-t border-ink pt-8">
        <div className="col-span-4 md:col-span-8 lg:col-span-12">
          <p className="type-label text-muted">Focus visible</p>
          <div inert className="mt-4">
            <ProjectRow project={projects[1]} className="focus-ring" />
          </div>
        </div>
        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          <p className="type-label text-muted">Hover</p>
          <p className="mt-4">
            The row inverts: ink background and paper text, with the number and arrow in accent.
            Tags flip to match.
          </p>
        </div>
      </Grid>
    </SgSection>
  );
}
