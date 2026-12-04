import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { homeSections } from "@/content/home";
import { services } from "@/content/services";
import { RISE_FROM } from "@/lib/motion";

/**
 * Home › For clients (04, or 05 when Activity shows): one column per service, two across from
 * 768px and three from 1024px, where they start on column 3 in line with the section title.
 * They rise in one after another as they scroll into view.
 */
export function ForClients({ number }: { number: string }) {
  const { title, link } = homeSections.clients;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} link={link} />
        <Grid className="mt-12">
          <RiseInView className="col-span-full lg:col-span-10 lg:col-start-3">
            <ul className="grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-6">
              {services.map(({ slug, name, summary }, index) => (
                <li key={slug} data-motion="" style={RISE_FROM} className="border-t border-ink pt-6">
                  <p aria-hidden="true" className="type-label">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-6 type-h3">{name}</h3>
                  <p className="mt-4 type-body-lg">{summary}</p>
                </li>
              ))}
            </ul>
          </RiseInView>
        </Grid>
      </Container>
    </section>
  );
}
