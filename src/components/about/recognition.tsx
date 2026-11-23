import { Container } from "@/components/ui/container";
import { RuledList } from "@/components/ui/ruled-list";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutSections, recognition } from "@/content/about";

/** About › Recognition: one ruled row per certificate or competition. */
export function Recognition({ number }: { number: string }) {
  const { title } = aboutSections.recognition;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} count={recognition.length} />
        <RuledList items={recognition} className="mt-12" />
      </Container>
    </section>
  );
}
