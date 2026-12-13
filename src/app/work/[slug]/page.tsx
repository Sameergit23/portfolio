import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudyComponents } from "@/components/case-study/body-components";
import { NextProject } from "@/components/case-study/next-project";
import { ProjectMeta } from "@/components/case-study/project-meta";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { ProjectImage } from "@/components/ui/project-image";
import { RevealText } from "@/components/ui/reveal-text";
import { JsonLd } from "@/components/seo/json-ld";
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

  return (
    <>
      <JsonLd data={caseStudyJsonLd(project)} />
      <article>
        <Container as="header" className="pt-12 md:pt-16">
          <ProjectMeta project={project} />
          <RevealText
            as="h1"
            trigger="load"
            text={project.title}
            accentStop
            className="mt-16 type-display lg:mt-24"
          />
          <Grid className="mt-8">
            <p className="col-span-4 type-body-lg md:col-span-6">{project.oneLine}</p>
          </Grid>
          <ProjectImage
            project={project}
            ratio="16/10"
            placeholder="Cover image"
            showNumber={false}
            eager
            sizes="(min-width: 1440px) 1344px, 100vw"
            className="mt-12"
          />
        </Container>
        <Container className="pt-section pb-section">
          <Grid className="gap-y-6">
            {/* eslint-disable-next-line react-hooks/static-components -- each MDX body is a module-level component; the lookup returns the same one for a slug every time. */}
            <Content components={caseStudyComponents} />
          </Grid>
        </Container>
      </article>
      <NextProject project={getNextProject(slug)} />
    </>
  );
}
