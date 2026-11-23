import { Container } from "@/components/ui/container";
import { RuledList } from "@/components/ui/ruled-list";
import { SectionHeader } from "@/components/ui/section-header";
import { stack, stackHeading } from "@/content/stack";

type CoreStackProps = {
  /** The section's index on the page, e.g. "03" on Home. */
  number: string;
};

/** Core stack, on Home and About: one row per technology and what it's used for. */
export function CoreStack({ number }: CoreStackProps) {
  return (
    <section>
      <Container className="pb-section">
        <SectionHeader
          number={number}
          title={stackHeading.title}
          count={stack.length}
          note={stackHeading.note}
        />
        <RuledList
          items={stack.map(({ name, use }) => ({ title: name, detail: use }))}
          className="mt-12"
        />
      </Container>
    </section>
  );
}
