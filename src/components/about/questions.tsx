import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { RuledList } from "@/components/ui/ruled-list";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutSections, questions } from "@/content/about";

/**
 * About › Questions: one ruled row per question, the answer beside it, rising in as it scrolls
 * into view. The same list is published as FAQPage structured data (src/lib/json-ld.ts).
 */
export function Questions({ number }: { number: string }) {
  const { title } = aboutSections.questions;

  return (
    <section id="questions" className="scroll-mt-4">
      <Container className="pb-section">
        <SectionHeader number={number} title={title} count={questions.length} />
        <RiseInView className="mt-12">
          <RuledList
            items={questions.map(({ question, answer }) => ({ title: question, detail: answer }))}
            layout="stacked"
            riseIn
          />
        </RiseInView>
      </Container>
    </section>
  );
}
