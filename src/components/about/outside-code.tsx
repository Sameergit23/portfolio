import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutSections } from "@/content/about";
import OutsideCodeText from "@/content/about/outside-code.mdx";
import { aboutProse } from "./about-prose";

/** About › Outside code: a short paragraph, 6 columns wide and in line with the section title. */
export function OutsideCode({ number }: { number: string }) {
  const { title } = aboutSections.outsideCode;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} />
        <Grid className="mt-12">
          <div className="col-span-4 space-y-6 md:col-span-6 lg:col-start-3">
            <OutsideCodeText components={aboutProse} />
          </div>
        </Grid>
      </Container>
    </section>
  );
}
