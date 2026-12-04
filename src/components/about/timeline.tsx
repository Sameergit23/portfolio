import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutSections, timeline } from "@/content/about";
import { RISE_FROM } from "@/lib/motion";

// Two columns at every width. From 1024px the events line up with the section titles.
const YEAR = "col-span-1 md:col-span-2";
const EVENT = "col-span-3 md:col-span-6 lg:col-span-8";

/**
 * About › Timeline: a Year | What happened table under 1px rules, newest first. The rows rise
 * in one after another as the table scrolls into view.
 */
export function Timeline({ number }: { number: string }) {
  const { title } = aboutSections.timeline;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} count={timeline.length} />
        <div className="mt-12">
          {/* Column labels. Each row reads fine on its own, so they're hidden from screen readers. */}
          <Grid aria-hidden="true" className="pb-3 type-label text-muted">
            <span className={YEAR}>Year</span>
            <span className={EVENT}>What happened</span>
          </Grid>
          <RiseInView>
            <ol className="border-b border-ink">
              {timeline.map(({ year, event }) => (
                <li key={event} data-motion="" style={RISE_FROM}>
                  <Grid className="items-baseline gap-y-2 border-t border-ink py-6">
                    <span className={`${YEAR} type-label`}>{year}</span>
                    <p className={`${EVENT} type-body-lg`}>{event}</p>
                  </Grid>
                </li>
              ))}
            </ol>
          </RiseInView>
        </div>
      </Container>
    </section>
  );
}
