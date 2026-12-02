import { Container } from "@/components/ui/container";
import { RuledList } from "@/components/ui/ruled-list";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutSections, questions } from "@/content/about";

/**
 * About › Questions: one ruled row per question, the answer beside it. The same list is
 * published as FAQPage structured data (src/lib/json-ld.ts).
 */
export function Questions({ number }: { number: string }) {
  const { title } = aboutSections.questions;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} count={questions.length} />
        <RuledList
          items={questions.map(({ question, answer }) => ({ title: question, detail: answer }))}
          className="mt-12"
        />
      </Container>
    </section>
  );
}
