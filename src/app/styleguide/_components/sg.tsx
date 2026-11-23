import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/cn";

type SgSectionProps = {
  number: string;
  title: string;
  /** One or two sentences under the header saying what the section shows. */
  intro?: string;
  children: ReactNode;
  className?: string;
};

/** A styleguide section: numbered header, optional intro, content, section bottom padding. */
export function SgSection({ number, title, intro, children, className }: SgSectionProps) {
  return (
    <section className={cn("pb-section", className)}>
      <Container>
        <SectionHeader number={number} title={title} />
        {intro && (
          <Grid className="mt-8">
            <p className="col-span-4 text-muted md:col-span-6 md:col-start-3 lg:col-start-3">{intro}</p>
          </Grid>
        )}
        <div className="mt-12">{children}</div>
      </Container>
    </section>
  );
}

type StateDemoProps = {
  /** Component and variant, e.g. "Button · primary". */
  name: string;
  /** The live component: hover it, or Tab to it. */
  children: ReactNode;
  /** The same component with the focus ring applied statically. */
  focusPreview: ReactNode;
  focus: string;
  hover: string;
};

/** One component in three states: default (live), focus visible (static preview), hover (described). */
export function StateDemo({ name, children, focusPreview, focus, hover }: StateDemoProps) {
  return (
    <Grid className="gap-y-6 border-t border-ink py-8">
      <p className="col-span-4 type-label md:col-span-8 lg:col-span-3">{name}</p>
      <div className="col-span-4 lg:col-span-3">
        <p className="type-label text-muted">Default</p>
        <div className="mt-4">{children}</div>
      </div>
      <div className="col-span-4 lg:col-span-3">
        <p className="type-label text-muted">Focus visible</p>
        {/* inert: a still picture of the focus state, skipped by Tab and screen readers. */}
        <div inert className="mt-4">
          {focusPreview}
        </div>
        <p className="mt-4 text-muted">{focus}</p>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-3">
        <p className="type-label text-muted">Hover</p>
        <p className="mt-4">{hover}</p>
      </div>
    </Grid>
  );
}

type SpecListProps = {
  items: { term: string; detail: ReactNode }[];
  className?: string;
};

/** Term and detail pairs on the page grid, e.g. a token name and its value. */
export function SpecList({ items, className }: SpecListProps) {
  return (
    <dl className={cn("border-b border-ink", className)}>
      {items.map(({ term, detail }) => (
        <Grid key={term} className="items-baseline gap-y-2 border-t border-ink py-4">
          <dt className="col-span-4 type-label md:col-span-3">{term}</dt>
          <dd className="col-span-4 md:col-span-5 lg:col-span-9">{detail}</dd>
        </Grid>
      ))}
    </dl>
  );
}
