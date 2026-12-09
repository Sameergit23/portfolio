import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { GridLines } from "@/components/ui/grid-lines";
import { ImageBox } from "@/components/ui/image-box";
import { RevealText } from "@/components/ui/reveal-text";
import { about } from "@/content/about";
import { hero } from "@/content/home";
import { site } from "@/content/site";

/** How wide the photo renders: 4 of 12 columns from 1024px, 3 of 8 from 768px, 3 of 4 below. */
const PHOTO_SIZES = "(min-width: 1440px) 432px, (min-width: 1024px) 30vw, (min-width: 768px) 33vw, 75vw";

/**
 * Home › 01 Index: the column lines behind, availability badge top-right, display heading,
 * intro and both actions. Sameer's portrait (src/content/about.ts › portrait) stands beside
 * the heading from 768px (the last 3 of 8 columns, then 4 of 12) and under the actions on
 * phones, so the page most likely to rank for his name shows his face. Each text block sits
 * on paper so the lines don't run through it.
 */
export function Hero() {
  return (
    <section className="relative isolate">
      <GridLines />
      <Container className="pt-12 pb-section md:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="bg-paper type-label">{hero.label}</p>
          <Badge className="bg-paper">{site.availability}</Badge>
        </div>

        {/* Heading, then intro and actions; the photo spans both rows from 768px. */}
        <Grid className="mt-16 items-start gap-y-12 lg:mt-24">
          {/* text-balance only matters on very narrow screens, where a line has to wrap. */}
          <RevealText
            as="h1"
            trigger="load"
            text={hero.headingLines}
            accentStop
            className="col-span-4 max-w-[12.5ch] bg-paper type-display text-balance md:col-span-5 lg:col-span-8"
          />

          <div className="col-span-4 md:col-span-5 lg:col-span-6">
            <p className="bg-paper type-body-lg">{hero.intro}</p>

            {/* Full-width buttons on phones, side by side from 640px. */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button href="/contact" className="w-full sm:w-auto">
                Start a project
              </Button>
              <Button
                variant="secondary"
                href={site.resume.href}
                download={site.resume.download || undefined}
                arrow={site.resume.arrow}
                className="w-full bg-paper sm:w-auto"
              >
                Download résumé
              </Button>
            </div>
          </div>

          <ImageBox
            src={about.portrait.src}
            alt={about.portrait.alt}
            ratio="4/5"
            sizes={PHOTO_SIZES}
            placeholder="Photo"
            focus={about.portrait.focus}
            eager
            className="col-span-3 md:col-span-3 md:col-start-6 md:row-span-2 md:row-start-1 lg:col-span-4 lg:col-start-9"
          />
        </Grid>
      </Container>
    </section>
  );
}
