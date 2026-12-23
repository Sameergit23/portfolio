import type { Metadata } from "next";
import { ClientWork } from "@/components/sections/client-work";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { ProjectRow } from "@/components/ui/project-row";
import { RevealText } from "@/components/ui/reveal-text";
import { JsonLd } from "@/components/seo/json-ld";
import { WorkBrowser } from "@/components/work/work-browser";
import { workIndex } from "@/content/case-studies";
import { projects } from "@/content/projects";
import { getSection } from "@/content/site";
import { workJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const section = getSection("/work");

export const metadata: Metadata = pageMetadata({
  searchTitle: workIndex.searchTitle,
  description: workIndex.intro,
  path: "/work",
});

export default function WorkPage() {
  const count = String(projects.length).padStart(2, "0");

  return (
    <>
      <JsonLd data={workJsonLd()} />
      <Container className="pt-8 pb-section md:pt-10">
        <p className="type-label">
          ({count}) {workIndex.label}
        </p>
        <RevealText
          as="h1"
          trigger="load"
          text={section.label}
          accentStop
          className="mt-8 type-display lg:mt-10"
        />
        <Grid className="mt-8">
          <p className="col-span-4 type-body-lg md:col-span-6">{workIndex.intro}</p>
        </Grid>
      </Container>
      <Container className="pb-section">
        <WorkBrowser projects={projects}>
          {projects.map((project) => (
            <li key={project.slug} data-slug={project.slug}>
              <ProjectRow project={project} columns={8} headingAs="h2" />
            </li>
          ))}
        </WorkBrowser>
      </Container>
      <ClientWork number="01" />
    </>
  );
}
