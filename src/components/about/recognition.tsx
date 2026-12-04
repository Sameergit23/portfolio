import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { RuledList } from "@/components/ui/ruled-list";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutSections, recognition } from "@/content/about";

/** About › Recognition: one ruled row per certificate or competition, rising in as it scrolls into view. */
export function Recognition({ number }: { number: string }) {
  const { title } = aboutSections.recognition;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} count={recognition.length} />
        <RiseInView className="mt-12">
          <RuledList items={recognition} riseIn />
        </RiseInView>
      </Container>
    </section>
  );
}
