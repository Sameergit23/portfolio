import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { Tag } from "@/components/ui/tag";
import { services, servicesPage, type Service } from "@/content/services";
import { RISE_FROM } from "@/lib/motion";

type WhatIDoProps = {
  /** The section's index on the page, e.g. "01". */
  number: string;
};

/** /services › What I do: one large block per service, lettered A, B, C, rising in as they scroll into view. */
export function WhatIDo({ number }: WhatIDoProps) {
  return (
    <section>
      <Container className="pb-section">
        <SectionHeader
          number={number}
          title={servicesPage.sections.whatIDo}
          count={services.length}
        />
        <RiseInView className="mt-12">
          <ol className="border-b border-ink">
            {services.map((service, index) => (
              <li key={service.slug} id={service.slug} data-motion="" style={RISE_FROM}>
                <ServiceBlock service={service} letter={String.fromCharCode(65 + index)} />
              </li>
            ))}
          </ol>
        </RiseInView>
      </Container>
    </section>
  );
}

/**
 * Letter | title on the first line. From 1024px the description, Good for and tools fill the
 * right half, in line with the Core stack detail column; below that they stack under the title.
 */
function ServiceBlock({ service, letter }: { service: Service; letter: string }) {
  const { slug, name, summary, detail, goodFor, tools } = service;

  return (
    <Grid className="items-baseline gap-y-6 border-t border-ink py-12 md:py-16 lg:gap-y-8">
      {/* The <ol> already conveys order; the letter is decoration. */}
      <span aria-hidden="true" className="col-span-1 type-label lg:col-span-2">
        {letter}
      </span>
      <h3 className="col-span-3 type-h3 md:col-span-7 lg:col-span-4 lg:col-start-3">{name}</h3>
      <p className="col-span-4 type-body-lg md:col-span-6 md:col-start-2 lg:col-span-6 lg:col-start-7">
        {summary} {detail}
      </p>
      <div className="col-span-4 md:col-span-3 md:col-start-2 lg:col-start-7">
        <p id={`${slug}-good-for`} className="type-label text-muted">
          Good for
        </p>
        <ul aria-labelledby={`${slug}-good-for`} className="mt-3 space-y-2">
          {goodFor.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="col-span-4 md:col-span-3">
        <p id={`${slug}-tools`} className="type-label text-muted">
          Tools
        </p>
        <ul aria-labelledby={`${slug}-tools`} className="mt-3 flex flex-wrap gap-2">
          {tools.map((tool) => (
            <li key={tool}>
              <Tag>{tool}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </Grid>
  );
}
