import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { GridLines } from "@/components/ui/grid-lines";
import { RevealText } from "@/components/ui/reveal-text";
import { hero } from "@/content/home";
import { site } from "@/content/site";

/**
 * Home › 01 Index: the column lines behind, availability badge top-right, display heading,
 * intro and both actions. Each text block sits on paper so the lines don't run through it.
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

        {/* text-balance only matters on very narrow screens, where a line has to wrap. */}
        <RevealText
          as="h1"
          trigger="load"
          text={hero.headingLines}
          accentStop
          className="mt-16 max-w-[12.5ch] bg-paper type-display text-balance lg:mt-24"
        />

        <Grid className="mt-12">
          <p className="col-span-4 bg-paper type-body-lg md:col-span-6">{hero.intro}</p>
        </Grid>

        {/* Full-width buttons on phones, side by side from 640px. */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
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
      </Container>
    </section>
  );
}
