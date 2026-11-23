import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { RevealText } from "@/components/ui/reveal-text";
import { servicesPage } from "@/content/services";
import { getSection, site } from "@/content/site";

/**
 * /services intro: the display heading, then the one-line pitch. The availability badge sits
 * beside the line from 1024px, under it below that.
 */
export function ServicesIntro() {
  return (
    <Container as="header" className="pt-12 pb-section md:pt-16">
      <RevealText
        as="h1"
        trigger="load"
        text={getSection("/services").label}
        accentStop
        className="mt-16 type-display lg:mt-24"
      />
      <Grid className="mt-8 items-start gap-y-6">
        <p className="col-span-4 type-body-lg md:col-span-6">{servicesPage.intro}</p>
        <Badge className="col-span-4 justify-self-start lg:col-span-4 lg:col-start-9 lg:justify-self-end">
          {site.availability}
        </Badge>
      </Grid>
    </Container>
  );
}
