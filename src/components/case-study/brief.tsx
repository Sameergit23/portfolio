import type { ReactNode } from "react";
import { RiseInView } from "@/components/motion/rise-in-view";
import type { Project } from "@/content/projects";
import { resultKinds } from "@/content/tags";
import { RISE_FROM } from "@/lib/motion";

/**
 * A case study in four short columns, from its frontmatter: the problem, the goals, Sameer's part
 * and the result, labelled with the kind of evidence it is (production, tested, prototype).
 */
export function Brief({ project }: { project: Project }) {
  const { problem, goals, responsibilities, result } = project;

  return (
    <RiseInView>
      <dl className="grid gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
        <Column term="Problem">{problem}</Column>
        <Column term="Goals">
          <Lines items={goals} />
        </Column>
        <Column term="My part">
          <Lines items={responsibilities} />
        </Column>
        <Column term={resultKinds[result.kind]}>{result.text}</Column>
      </dl>
    </RiseInView>
  );
}

function Column({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div data-motion="" style={RISE_FROM} className="border-t border-ink pt-3">
      <dt className="type-label text-muted">{term}</dt>
      <dd className="mt-3">{children}</dd>
    </div>
  );
}

function Lines({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 bg-ink" />
          {item}
        </li>
      ))}
    </ul>
  );
}
