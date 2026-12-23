import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeader } from "@/components/ui/section-header";
import { homeSections } from "@/content/home";
import { featuredProjects, projects } from "@/content/projects";
import { RISE_FROM } from "@/lib/motion";

/**
 * Home › Featured projects: the featured case studies as cards, three across from 1024px, rising
 * in one after another as they scroll into view.
 */
export function SelectedWork({ number }: { number: string }) {
  const { title, link } = homeSections.work;
  const total = String(projects.length).padStart(2, "0");

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader
          number={number}
          title={title}
          link={{ href: link.href, label: `${link.label} (${total})` }}
        />
        <RiseInView className="mt-12">
          <Grid as="ul" className="gap-y-12">
            {featuredProjects.map((project) => (
              <li key={project.slug} data-motion="" style={RISE_FROM} className="col-span-4">
                <ProjectCard project={project} />
              </li>
            ))}
          </Grid>
        </RiseInView>
      </Container>
    </section>
  );
}
