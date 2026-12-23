import type { Metadata } from "next";
import { Achievements } from "@/components/home/achievements";
import { Articles } from "@/components/home/articles";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { Highlights } from "@/components/home/highlights";
import { SelectedWork } from "@/components/home/selected-work";
import { ServicesList } from "@/components/home/services-list";
import { ClientWork } from "@/components/sections/client-work";
import { FounderStory } from "@/components/sections/founder-story";
import { HowWeWork } from "@/components/sections/how-we-work";
import { ProjectCta } from "@/components/sections/project-cta";
import { Testimonials } from "@/components/sections/testimonials";
import { JsonLd } from "@/components/seo/json-ld";
import { publishedClientWork } from "@/content/client-work";
import { homeSections } from "@/content/home";
import { publishedPosts } from "@/content/posts";
import { testimonials } from "@/content/testimonials";
import { homeJsonLd } from "@/lib/json-ld";
import { pageMetadata, SITE_DESCRIPTION } from "@/lib/metadata";
import { sectionNumbers } from "@/lib/section-numbers";

// The site's default title (no page title) and its one-sentence description, which is what a
// search for the name shows.
export const metadata: Metadata = pageMetadata({ description: SITE_DESCRIPTION, path: "/" });

export default function HomePage() {
  // A section with nothing to show yet takes no number, and the ones after it close up.
  const n = sectionNumbers([
    "work",
    "story",
    publishedClientWork.length > 0 && "clients",
    testimonials.length > 0 && "testimonials",
    "services",
    "process",
    "achievements",
    publishedPosts.length > 0 && "articles",
    "questions",
  ]);

  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <Highlights />
      <SelectedWork number={n.work} />
      <FounderStory number={n.story} short />
      <ClientWork number={n.clients} short />
      <Testimonials number={n.testimonials} title={homeSections.testimonials.title} />
      <ServicesList number={n.services} />
      <HowWeWork number={n.process} />
      <Achievements number={n.achievements} />
      <Articles number={n.articles} />
      <Faq number={n.questions} />
      <ProjectCta heading={homeSections.contact.title} text={homeSections.contact.text} />
    </>
  );
}
