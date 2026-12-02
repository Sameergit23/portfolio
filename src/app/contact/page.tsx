import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/contact-hero";
import { HiringBlock } from "@/components/contact/hiring-block";
import { ProjectBlock } from "@/components/contact/project-block";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { contactPage } from "@/content/contact";
import { getSection } from "@/content/site";
import { contactJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: getSection("/contact").label,
  description: contactPage.description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactJsonLd(contactPage.description)} />
      <ContactHero />
      {/* Recruiters on the left and the client form on the right from 1024px; stacked below. */}
      <Container className="pb-section">
        <Grid className="items-start gap-y-section">
          <HiringBlock className="col-span-4 md:col-span-6 lg:col-span-4" />
          <ProjectBlock className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6" />
        </Grid>
      </Container>
    </>
  );
}
