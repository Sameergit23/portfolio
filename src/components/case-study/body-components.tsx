import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { CodeBlock, CodeFigure, InlineCode } from "@/components/mdx/code";
import { PROSE } from "@/components/mdx/prose";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { caseStudySections, getCaseStudySection } from "@/content/case-studies";
import { Figure } from "./figure";
import { Flow } from "./flow";
import { MessageDemo } from "./message-demo";
import { PhoneDemo } from "./phone-demo";
import {
  Callout,
  Cards,
  Challenge,
  Checklist,
  Exchange,
  Gap,
  Merge,
  Stats,
  Steps,
} from "./visuals";

// The MDX body renders straight into a 12-column grid. Prose takes the reading column
// (src/components/mdx/prose.ts), aligned with the section titles; section headers and
// figures span the full width.

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return "";
}

/** "## The problem" → the numbered section header from src/content/case-studies.ts. */
function SectionHeading({ children }: ComponentPropsWithoutRef<"h2">) {
  const heading = textOf(children);
  const section = getCaseStudySection(heading);
  if (!section) {
    const allowed = caseStudySections.map(({ title }) => title).join(" · ");
    throw new Error(`Unknown case study section "## ${heading}". Use one of: ${allowed}.`);
  }
  return (
    <SectionHeader
      number={section.number}
      title={section.title}
      className="col-span-full mt-section mb-6 first:mt-0"
    />
  );
}

function SubHeading({ children }: ComponentPropsWithoutRef<"h3">) {
  return <h3 className={`${PROSE} mt-6 type-h3`}>{children}</h3>;
}

function Paragraph({ children }: ComponentPropsWithoutRef<"p">) {
  return <p className={`${PROSE} type-body-lg`}>{children}</p>;
}

function BulletList({ children }: ComponentPropsWithoutRef<"ul">) {
  return <ul className={`${PROSE} list-disc space-y-2 pl-6 type-body-lg`}>{children}</ul>;
}

function NumberedList({ children }: ComponentPropsWithoutRef<"ol">) {
  return <ol className={`${PROSE} list-decimal space-y-2 pl-6 type-body-lg`}>{children}</ol>;
}

function Link({ href = "", children }: ComponentPropsWithoutRef<"a">) {
  return <TextLink href={href}>{children}</TextLink>;
}

/**
 * Components for case study MDX: Markdown elements, <Figure>, the visual blocks <Gap>, <Cards>,
 * <Steps>, <Merge>, <Callout>, <Challenge>, <Exchange>, <Stats> and <Checklist> (./visuals.tsx),
 * and the moving ones: <Flow>, <MessageDemo> and <PhoneDemo>. Code is shared with posts.
 */
export const caseStudyComponents: MDXComponents = {
  h2: SectionHeading,
  h3: SubHeading,
  p: Paragraph,
  ul: BulletList,
  ol: NumberedList,
  a: Link,
  code: InlineCode,
  figure: CodeFigure,
  pre: CodeBlock,
  Figure,
  Gap,
  Cards,
  Steps,
  Merge,
  Callout,
  Challenge,
  Stats,
  Checklist,
  Exchange,
  Flow,
  MessageDemo,
  PhoneDemo,
};
