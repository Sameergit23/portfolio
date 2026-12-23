import { RiseInView } from "@/components/motion/rise-in-view";
import { TransitionLink } from "@/components/transition/transition-link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { homeSections } from "@/content/home";
import { services } from "@/content/services";
import { RISE_FROM } from "@/lib/motion";

/**
 * Home › Services: every service as one ruled link to its block on /services, in two columns from
 * 768px and three from 1024px. Phones show the names only, so the list stays short.
 */
export function ServicesList({ number }: { number: string }) {
  const { title, link } = homeSections.services;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} link={link} />
        <Grid className="mt-8 md:mt-12">
          <RiseInView className="col-span-full lg:col-span-10 lg:col-start-3">
            <ul className="grid gap-x-5 border-b border-ink md:grid-cols-2 md:gap-y-8 md:border-b-0 lg:grid-cols-3 lg:gap-x-6">
              {services.map(({ slug, name, summary }) => (
                <li key={slug} data-motion="" style={RISE_FROM} className="border-t border-ink">
                  <TransitionLink
                    href={`/services#${slug}`}
                    className="group flex h-full flex-col py-3 transition-colors hover:text-accent md:py-4"
                  >
                    <span className="flex min-h-8 items-center justify-between gap-4 text-[20px] leading-tight font-semibold">
                      {name}
                      <ArrowIcon className="transition-transform motion-safe:group-hover:translate-x-1" />
                    </span>
                    <span className="mt-2 hidden text-muted md:block">{summary}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </RiseInView>
        </Grid>
      </Container>
    </section>
  );
}
