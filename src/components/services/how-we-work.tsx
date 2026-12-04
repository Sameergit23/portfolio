import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { servicesPage, workSteps } from "@/content/services";
import { DRAW_FROM_LEFT, RISE_FROM } from "@/lib/motion";

type HowWeWorkProps = {
  /** The section's index on the page, e.g. "02". */
  number: string;
};

/**
 * /services › How we work: the four steps in a row from 768px, joined by a rule that draws
 * across as they scroll into view while each step rises in; from 1024px they start on column
 * 3, in line with the section title. On phones they become a ruled vertical list, number
 * beside the step.
 */
export function HowWeWork({ number }: HowWeWorkProps) {
  return (
    <section>
      <Container className="pb-section">
        <SectionHeader
          number={number}
          title={servicesPage.sections.howWeWork}
          count={workSteps.length}
        />
        <Grid className="mt-12">
          <RiseInView className="relative col-span-full lg:col-span-10 lg:col-start-3">
            <span
              data-motion="draw"
              style={DRAW_FROM_LEFT}
              aria-hidden="true"
              className="absolute inset-x-0 top-0 hidden h-px bg-ink md:block"
            />
            <ol className="border-b border-ink md:grid md:grid-cols-4 md:gap-x-5 md:border-b-0 lg:gap-x-6">
              {workSteps.map(({ title, text }, index) => (
                <li
                  key={title}
                  data-motion=""
                  style={RISE_FROM}
                  className="grid grid-cols-4 items-baseline gap-x-4 gap-y-2 border-t border-ink py-6 md:block md:border-t-0 md:pb-0"
                >
                  {/* The <ol> already conveys order; the visible number is decoration. */}
                  <span aria-hidden="true" className="type-label">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="col-span-3 type-h3 md:mt-6">{title}</h3>
                  <p className="col-span-3 col-start-2 type-body-lg md:mt-2">{text}</p>
                </li>
              ))}
            </ol>
          </RiseInView>
        </Grid>
      </Container>
    </section>
  );
}
