import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { Gallery } from "@/components/sections/gallery";
import { recognition } from "@/content/about";
import { gallery } from "@/content/gallery";
import { homeSections } from "@/content/home";

/** How many photos Home shows; /about#gallery has them all, with filters. */
const PHOTOS = 2;

/** Home › Achievements: certificates and hackathons in one ruled row, then the newest photos. */
export function Achievements({ number }: { number: string }) {
  const { title, link } = homeSections.achievements;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} link={link} />
        <Grid className="mt-8 md:mt-12">
          <div className="col-span-full lg:col-span-10 lg:col-start-3">
            <ul className="grid gap-x-5 md:grid-cols-3 lg:gap-x-6">
              {recognition.map(({ title: name, detail }) => (
                <li key={name} className="border-t border-ink py-4">
                  <h3 className="text-[20px] leading-tight font-semibold">{name}</h3>
                  <p className="mt-1 text-muted">{detail}</p>
                </li>
              ))}
            </ul>
            {gallery.length > 0 && (
              <div className="mt-8">
                <Gallery items={gallery.slice(0, PHOTOS)} />
              </div>
            )}
          </div>
        </Grid>
      </Container>
    </section>
  );
}
