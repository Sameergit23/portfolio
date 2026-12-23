import type { Metadata } from "next";
import { HowWeWork } from "@/components/sections/how-we-work";
import { ProjectCta } from "@/components/sections/project-cta";
import { Testimonials } from "@/components/sections/testimonials";
import { JsonLd } from "@/components/seo/json-ld";
import { PricingNote } from "@/components/services/pricing-note";
import { ServicesIntro } from "@/components/services/services-intro";
import { WhatIDo } from "@/components/services/what-i-do";
import { servicesPage } from "@/content/services";
import { testimonials } from "@/content/testimonials";
import { servicesJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { sectionNumbers } from "@/lib/section-numbers";

export const metadata: Metadata = pageMetadata({
  searchTitle: servicesPage.searchTitle,
  description: servicesPage.description,
  path: "/services",
});

export default function ServicesPage() {
  // Testimonials hide themselves while there are none, and the numbers after them close up.
  const n = sectionNumbers(["whatIDo", "howWeWork", testimonials.length > 0 && "proof", "pricing"]);

  return (
    <>
      <JsonLd data={servicesJsonLd()} />
      <ServicesIntro />
      <WhatIDo number={n.whatIDo} />
      <HowWeWork number={n.howWeWork} />
      <Testimonials number={n.proof} title={servicesPage.sections.proof} />
      <PricingNote number={n.pricing} />
      <ProjectCta heading={servicesPage.ctaHeading} />
    </>
  );
}
