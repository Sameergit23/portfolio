import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudyComponents } from "@/components/case-study/body-components";
import { Brief } from "@/components/case-study/brief";
import { DemoVideo } from "@/components/case-study/demo-video";
import { NextProject } from "@/components/case-study/next-project";
import { ProjectMeta } from "@/components/case-study/project-meta";
import { CtaStrip } from "@/components/sections/cta-strip";
import { RelatedServices } from "@/components/sections/related-services";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { ProjectImage } from "@/components/ui/project-image";
import { RevealText } from "@/components/ui/reveal-text";
import { JsonLd } from "@/components/seo/json-ld";
import { caseStudyCta } from "@/content/case-studies";
import {
  getNextProject,
  getProject,
  getProjectContent,
  isComplete,
  projects,
} from "@/content/projects";
import { site } from "@/content/site";
import { caseStudyJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

type Params = PageProps<"/work/[slug]">["params"];

// Every case study is prerendered at build time; other slugs 404.
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

// Waiting for the params on a visit to an unlisted slug is on purpose (see the note above the
// page), so Next.js needn't suggest a <Suspense> boundary here while developing.
export const instant = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  // The share image comes from ./opengraph-image.tsx. The description stays within Google's
  // ~155-character snippet for every oneLine so far (the longest, NexusAI's, gives 152).
  const metadata = pageMetadata({
    title: `${project.title} case study`,
    description: `${project.oneLine}: a case study by ${site.name} on the problem, the build and the hard parts.`,
    path: `/work/${slug}`,
    article: { tags: project.tags },
  });
  // An unfinished case study (frontmatter still has [FILL]) stays out of search results.
  return isComplete(project) ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

// Params are read here, with no <Suspense> around the page: generateStaticParams lists every
// case study, so the whole article is built into the HTML in reading order. A boundary around
// this much content made React send its fallback first and the article last, in a hidden block
// a script moves into place, so crawlers that don't run JavaScript saw an empty page.
export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  const Content = getProjectContent(slug);
  if (!project || !Content) notFound();

  // The cover stays the first paint; a project with a film plays it over the top.
  const cover = (
    <ProjectImage
      project={project}
      ratio="16/10"
      placeholder="Cover image"
      showNumber={false}
      eager
      sizes="(min-width: 1440px) 1344px, 100vw"
    />
  );

  return (
    <>
      <JsonLd data={caseStudyJsonLd(project)} />
      <article>
        <Container as="header" className="pt-4 md:pt-6">
          <Breadcrumbs trail={[{ label: "Work", href: "/work" }]} current={project.title} />
          <RevealText
            as="h1"
            trigger="load"
            text={project.title}
            accentStop
            className="mt-6 type-display"
          />
          <Grid className="mt-8">
            <p className="col-span-4 type-body-lg md:col-span-6">
              {project.oneLine}
              {project.statusNote && <span className="mt-2 block text-muted">{project.statusNote}</span>}
            </p>
          </Grid>
          <div className="mt-10">
            <ProjectMeta project={project} />
          </div>
          {project.video ? (
            <DemoVideo video={project.video} name={project.title} className="mt-12">
              {cover}
            </DemoVideo>
          ) : (
            <div className="mt-12">{cover}</div>
          )}
        </Container>
        <Container className="pt-section">
          <Brief project={project} />
        </Container>
        <Container className="pt-section pb-section">
          <Grid className="gap-y-6">
            {/* eslint-disable-next-line react-hooks/static-components -- each MDX body is a module-level component; the lookup returns the same one for a slug every time. */}
            <Content components={caseStudyComponents} />
          </Grid>
        </Container>
      </article>
      <RelatedServices slugs={project.services} />
      <CtaStrip text={caseStudyCta} />
      <NextProject project={getNextProject(slug)} />
    </>
  );
}
