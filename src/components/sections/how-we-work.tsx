import { RiseInView } from "@/components/motion/rise-in-view";
import { CheckIcon } from "@/components/ui/check-icon";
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
 * How a project runs, on Home and /services: six steps, each with what the client has in hand
 * at its end. Two rows of three from 768px, each step's rule drawing across as the steps rise in;
 * a ruled list on phones.
 */
export function HowWeWork({ number }: HowWeWorkProps) {
  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={servicesPage.sections.howWeWork} count={workSteps.length} />
        <Grid className="mt-8 md:mt-12">
          <RiseInView className="col-span-full lg:col-span-10 lg:col-start-3">
            <ol className="md:grid md:grid-cols-3 md:gap-x-5 md:gap-y-10 lg:gap-x-6">
              {workSteps.map(({ title, text, youGet }, index) => (
                <li key={title} className="relative py-5 md:py-6">
                  <span
                    data-motion="draw"
                    style={DRAW_FROM_LEFT}
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-ink"
                  />
                  <div data-motion="" style={RISE_FROM} className="grid grid-cols-[3rem_1fr] md:block">
                    {/* The <ol> already conveys order; the visible number is decoration. */}
                    <span aria-hidden="true" className="pt-1 type-label text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[20px] leading-tight font-semibold md:mt-4 md:type-h3">{title}</h3>
                      <p className="mt-2">{text}</p>
                      <p className="mt-3 flex items-start gap-2 text-muted">
                        <CheckIcon className="mt-1" />
                        <span>
                          <span className="sr-only">You get: </span>
                          {youGet}
                        </span>
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </RiseInView>
        </Grid>
      </Container>
    </section>
  );
}
