import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { pricing, servicesPage } from "@/content/services";

type PricingNoteProps = {
  /** The section's index on the page: "04", or "03" while Proof is hidden. */
  number: string;
};

/** /services › Pricing note: the fixed-quote line, plus a starting price once one is set. */
export function PricingNote({ number }: PricingNoteProps) {
  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={servicesPage.sections.pricing} />
        <Grid className="mt-12">
          <div className="col-span-4 md:col-span-7 lg:col-span-9 lg:col-start-3">
            <p className="type-h3 text-balance">{pricing.note}</p>
            {pricing.startingPrice && <p className="mt-4 type-body-lg">{pricing.startingPrice}</p>}
          </div>
        </Grid>
      </Container>
    </section>
  );
}
