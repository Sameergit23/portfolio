import { Magnetic } from "@/components/motion/magnetic";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { GridLines } from "@/components/ui/grid-lines";
import { ImageBox } from "@/components/ui/image-box";
import { RevealText } from "@/components/ui/reveal-text";
import { TextLink } from "@/components/ui/text-link";
import { about } from "@/content/about";
import { hero } from "@/content/home";
import { site } from "@/content/site";

/** How wide the photo renders: 4 of 12 columns from 1024px, 3 of 8 from 768px, 3 of 4 below. */
const PHOTO_SIZES = "(min-width: 1440px) 432px, (min-width: 1024px) 30vw, (min-width: 768px) 33vw, 75vw";

/**
 * Home's opening: who Sameer is, what he builds, his portrait and what to do next. The portrait
 * (src/content/about.ts › portrait) stands beside the heading from 768px and under the actions
 * on phones. Everything fits a 1440 × 900 screen. Text sits on paper, so the column lines
 * behind don't run through it.
 */
export function Hero() {
  return (
    <section className="relative isolate">
      <GridLines />
      <Container className="pt-6 pb-section md:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <ul className="flex flex-wrap gap-x-3 gap-y-1 bg-paper type-label">
            {site.identity.map((label, index) => (
              <li key={label} className="flex gap-3">
                {label}
                {/* After the label, so a line that wraps never starts with one. */}
                {index < site.identity.length - 1 && (
                  <span aria-hidden="true" className="text-accent">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>
          <Badge className="bg-paper">{site.availability}</Badge>
        </div>

        {/* Heading, then intro and actions; the photo spans both rows from 768px. */}
        <Grid className="mt-8 items-start gap-y-8 md:mt-10">
          <RevealText
            as="h1"
            trigger="load"
            text={[`${hero.name}.`, hero.pitch]}
            accentStop
            className="col-span-4 bg-paper type-h1 md:col-span-5 lg:col-span-8 lg:pr-6"
          />

          <div className="col-span-4 md:col-span-5 lg:col-span-7">
            <p className="bg-paper type-body-lg">{hero.intro}</p>

            {/* Full-width buttons on phones, side by side from 640px. */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Magnetic className="flex sm:inline-flex">
                <Button href="/contact" className="w-full sm:w-auto">
                  Start a project
                </Button>
              </Magnetic>
              <Button variant="secondary" href="/work" className="w-full bg-paper sm:w-auto">
                Explore my work
              </Button>
              <TextLink
                href={site.resume.href}
                download={site.resume.download || undefined}
                className="inline-flex min-h-11 items-center gap-2 self-start bg-paper type-label sm:self-auto sm:px-2"
              >
                Download résumé
                {site.resume.srSuffix && <span className="sr-only">{site.resume.srSuffix}</span>}
                <ArrowIcon direction={site.resume.arrow} className="size-3" />
              </TextLink>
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
