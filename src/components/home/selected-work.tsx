import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeader } from "@/components/ui/section-header";
import { homeSections } from "@/content/home";
import { latestPublishedPost } from "@/content/posts";
import { featuredProjects, projects } from "@/content/projects";
import { LatestNote } from "./latest-note";

/**
 * Home › 02 Selected work: the featured projects as cards, three across from 1024px, then a
 * link to the newest note once a post is published (drafts don't count).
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
        <Grid as="ul" className="mt-12 gap-y-12">
          {featuredProjects.map((project) => (
            <li key={project.slug} className="col-span-4">
              <ProjectCard project={project} />
            </li>
          ))}
        </Grid>
        {latestPublishedPost && <LatestNote post={latestPublishedPost} />}
      </Container>
    </section>
  );
}
