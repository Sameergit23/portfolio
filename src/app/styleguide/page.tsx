import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { ActionsSection } from "./_sections/actions";
import { ColourSection } from "./_sections/colour";
import { GridLinesSection, GridSection } from "./_sections/grid";
import { HeadersSection } from "./_sections/headers";
import { LabelsSection } from "./_sections/labels";
import { MotionSection } from "./_sections/motion";
import { ProjectsSection } from "./_sections/projects";
import { SpacingSection } from "./_sections/spacing";
import { StatsSection } from "./_sections/stats";
import { TypographySection } from "./_sections/typography";

// Kept out of search: noindex here, and robots.txt disallows /styleguide.
export const metadata: Metadata = {
  title: "Styleguide",
  description: "The site's design tokens and components, for reference while building.",
  robots: { index: false, follow: false },
};

export default function StyleguidePage() {
  return (
    // Always light: the colour tokens re-scope to their light values inside this element.
    <div data-theme="light" className="bg-paper text-ink">
      <Container className="pt-16 pb-section md:pt-24">
        <Grid className="gap-y-8">
          <p className="col-span-4 type-label md:col-span-8 lg:col-span-12">
            Internal · not indexed
          </p>
          <h1 className="col-span-4 type-display md:col-span-8 lg:col-span-12">
            Styleguide<span className="text-accent">.</span>
          </h1>
          <p className="col-span-4 type-body-lg md:col-span-6">
            Every token, type style and component from DESIGN.md, in light mode. Hover the live
            examples and press Tab to move the focus ring; the focus column shows the ring without
            a keyboard.
          </p>
        </Grid>
      </Container>
      <ColourSection />
      <TypographySection />
      <SpacingSection />
      <GridSection />
      <GridLinesSection />
      <ActionsSection />
      <LabelsSection />
      <HeadersSection />
      <ProjectsSection />
      <StatsSection />
      <MotionSection />
    </div>
  );
}
