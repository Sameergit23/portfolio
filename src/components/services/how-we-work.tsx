import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { servicesPage, workSteps } from "@/content/services";

type HowWeWorkProps = {
  /** The section's index on the page, e.g. "02". */
  number: string;
};

/**
 * /services › How we work: the four steps in a row from 768px, each under its own 1px rule.
 * On phones they become a ruled vertical list, number beside the step.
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
        <Grid as="ol" className="mt-12 border-b border-ink md:border-b-0">
          {workSteps.map(({ title, text }, index) => (
            <li
              key={title}
              className="col-span-4 grid grid-cols-4 items-baseline gap-x-4 gap-y-2 border-t border-ink py-6 md:col-span-2 md:block md:pb-0 lg:col-span-3"
            >
              {/* The <ol> already conveys order; the visible number is decoration. */}
              <span aria-hidden="true" className="type-label">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="col-span-3 type-h3 md:mt-6">{title}</h3>
              <p className="col-span-3 col-start-2 type-body-lg md:mt-2">{text}</p>
            </li>
          ))}
        </Grid>
      </Container>
    </section>
  );
}
