import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { Stat } from "@/components/ui/stat";
import { proof } from "@/content/home";
import { RISE_FROM } from "@/lib/motion";

/**
 * Four proof stats under a 1px ink rule: one row from 1024px, 2 × 2 below. They fade and rise
 * into place once as the strip scrolls into view.
 */
export function ProofStrip() {
  return (
    <section>
      <Container className="pb-section">
        <RiseInView>
          <Grid as="ul" className="gap-y-12 border-t border-ink pt-8">
            {proof.map(({ value, label }) => (
              <li
                key={label}
                data-motion=""
                style={RISE_FROM}
                className="col-span-2 md:col-span-4 lg:col-span-3"
              >
                <Stat value={value} label={label} />
              </li>
            ))}
          </Grid>
        </RiseInView>
      </Container>
    </section>
  );
}
