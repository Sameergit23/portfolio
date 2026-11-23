import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { homeSections } from "@/content/home";
import { services } from "@/content/services";

/** Home › For clients (04, or 05 when Activity shows): one column per service, three across from 1024px. */
export function ForClients({ number }: { number: string }) {
  const { title, link } = homeSections.clients;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} link={link} />
        <Grid as="ul" className="mt-12 gap-y-12">
          {services.map(({ slug, name, summary }, index) => (
            <li key={slug} className="col-span-4 border-t border-ink pt-6">
              <p aria-hidden="true" className="type-label">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 type-h3">{name}</h3>
              <p className="mt-4 type-body-lg">{summary}</p>
            </li>
          ))}
        </Grid>
      </Container>
    </section>
  );
}
