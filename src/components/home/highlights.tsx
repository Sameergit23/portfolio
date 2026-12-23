import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { Stat } from "@/components/ui/stat";
import { highlights } from "@/content/home";
import { RISE_FROM } from "@/lib/motion";

/**
 * Professional highlights under a 1px ink rule: five across from 1280px, three from 768px, two on
 * phones. They fade and rise into place once as the strip scrolls into view.
 */
export function Highlights() {
  return (
    <section aria-label="Professional highlights">
      <Container className="pb-section">
        <RiseInView>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 border-t border-ink pt-8 md:grid-cols-3 md:gap-x-5 xl:grid-cols-5 xl:gap-x-6">
            {highlights.map(({ value, label }) => (
              <li key={label} data-motion="" style={RISE_FROM}>
                <Stat value={value} label={label} />
              </li>
            ))}
          </ul>
        </RiseInView>
      </Container>
    </section>
  );
}
