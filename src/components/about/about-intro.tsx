import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { RevealText } from "@/components/ui/reveal-text";
import IntroText from "@/content/about/intro.mdx";
import { getSection } from "@/content/site";
import { aboutProse } from "./about-prose";
import { Portrait } from "./portrait";

/**
 * About intro: the display heading, then the portrait beside three short paragraphs.
 * Side by side from 768px (3 + 5 columns, then 4 + 6 from 1024px); stacked on phones.
 */
export function AboutIntro() {
  return (
    <Container as="header" className="pt-12 pb-section md:pt-16">
      <RevealText
        as="h1"
        trigger="load"
        text={getSection("/about").label}
        accentStop
        className="mt-16 type-display lg:mt-24"
      />
      <Grid className="mt-12 items-start gap-y-8 md:mt-16">
        <Portrait className="col-span-4 md:col-span-3 lg:col-span-4" />
        <div className="col-span-4 space-y-6 md:col-span-5 lg:col-span-6 lg:col-start-6">
          <IntroText components={aboutProse} />
        </div>
      </Grid>
    </Container>
  );
}
