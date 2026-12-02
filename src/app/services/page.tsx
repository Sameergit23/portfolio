import type { Metadata } from "next";
import { ProjectCta } from "@/components/sections/project-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { HowWeWork } from "@/components/services/how-we-work";
import { PricingNote } from "@/components/services/pricing-note";
import { Proof } from "@/components/services/proof";
import { ServicesIntro } from "@/components/services/services-intro";
import { WhatIDo } from "@/components/services/what-i-do";
import { servicesPage } from "@/content/services";
import { getSection } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { servicesJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { sectionNumbers } from "@/lib/section-numbers";

export const metadata: Metadata = pageMetadata({
  title: getSection("/services").label,
  description: servicesPage.intro,
  path: "/services",
});

export default function ServicesPage() {
  // Proof hides itself while there are no testimonials, and the numbers after it close up.
  const n = sectionNumbers(["whatIDo", "howWeWork", testimonials.length > 0 && "proof", "pricing"]);

  return (
    <>
      <JsonLd data={servicesJsonLd()} />
      <ServicesIntro />
      <WhatIDo number={n.whatIDo} />
      <HowWeWork number={n.howWeWork} />
      <Proof number={n.proof} />
      <PricingNote number={n.pricing} />
      <ProjectCta heading={servicesPage.ctaHeading} />
    </>
  );
}
