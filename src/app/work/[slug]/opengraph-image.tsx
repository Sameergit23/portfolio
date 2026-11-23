import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { OG_CONTENT_TYPE, OG_SIZE, shareImage } from "@/lib/og-image";

// Each case study's share image, built with the site: its number, title and one line.
export const alt = `Case study by ${site.name}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  return shareImage({
    label: project ? `Case study ${project.no}` : "Case study",
    title: project?.title ?? site.name,
    subtitle: project?.oneLine,
  });
}
