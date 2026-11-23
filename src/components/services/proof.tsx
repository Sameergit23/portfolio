import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { servicesPage } from "@/content/services";
import { testimonials } from "@/content/testimonials";

type ProofProps = {
  /** The section's index on the page, e.g. "03". */
  number: string;
};

/**
 * /services › Proof: one bordered card per testimonial, three across from 1024px and two from
 * 768px. Renders nothing while src/content/testimonials.ts is empty.
 */
export function Proof({ number }: ProofProps) {
  if (testimonials.length === 0) return null;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader
          number={number}
          title={servicesPage.sections.proof}
          count={testimonials.length}
        />
        <Grid as="ul" className="mt-12 gap-y-6">
          {testimonials.map(({ quote, name, role }) => (
            <li key={quote} className="col-span-4">
              <figure className="flex h-full flex-col justify-between gap-12 border border-ink p-6 md:p-8">
                <blockquote className="type-body-lg">
                  <p>“{quote}”</p>
                </blockquote>
                <figcaption>
                  <span className="block font-medium">{name}</span>
                  <span className="block text-muted">{role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </Grid>
      </Container>
    </section>
  );
}
