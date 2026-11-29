import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { RuledList } from "@/components/ui/ruled-list";
import { SectionHeader } from "@/components/ui/section-header";
import { StackMark } from "@/components/ui/stack-mark";
import { stack, stackHeading } from "@/content/stack";
import { RISE_FROM } from "@/lib/motion";
import { stackParts } from "@/lib/stack-icons";

type CoreStackProps = {
  /** The section's index on the page, e.g. "03" on Home. */
  number: string;
};

/**
 * A row's logos, one per technology in its name ("Next.js + TypeScript" gets two), on their own
 * line under the title. They start from RISE_FROM and RiseInView brings them in.
 */
function RowMarks({ name }: { name: string }) {
  return (
    <span data-motion style={RISE_FROM} aria-hidden="true" className="mt-3 flex gap-2">
      {stackParts(name).map((part) => (
        <StackMark key={part} name={part} className="size-[0.8em]" />
      ))}
    </span>
  );
}

/**
 * Core stack, on Home and About: one row per technology and what it's used for, with its logos.
 * When the list scrolls into view the logos rise in, row by row, 80ms apart (a 150ms fade with
 * reduced motion); hovering a row turns its logos accent.
 */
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
        <RiseInView className="mt-12">
          <RuledList
            items={stack.map(({ name, use }) => ({
              title: name,
              detail: use,
              marks: <RowMarks name={name} />,
            }))}
          />
        </RiseInView>
      </Container>
    </section>
  );
}
