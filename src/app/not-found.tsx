import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { GridLines } from "@/components/ui/grid-lines";
import { RevealText } from "@/components/ui/reveal-text";
import { notFoundPage } from "@/content/not-found";

export const metadata: Metadata = {
  title: "Page not found",
  description: notFoundPage.line,
};

/**
 * Any URL that isn't a page, and every notFound(): a huge "404." over the column lines, one
 * line, and Home and Work. Both buttons are outlined, since the footer's red "Start a project"
 * can share the screen with them.
 */
export default function NotFound() {
  return (
    <div className="relative isolate">
      <GridLines />
      <Container className="pt-12 pb-section md:pt-16">
        <p className="type-label">{notFoundPage.label}</p>
        <RevealText
          as="h1"
          trigger="load"
          text={notFoundPage.heading}
          accentStop
          className="mt-16 type-display lg:mt-24"
        />
        <Grid className="mt-8">
          <p className="col-span-4 type-body-lg md:col-span-6">{notFoundPage.line}</p>
        </Grid>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          {notFoundPage.actions.map(({ label, href }) => (
            <Button key={href} variant="secondary" href={href} className="w-full sm:w-auto">
              {label}
            </Button>
          ))}
        </div>
      </Container>
    </div>
  );
}
