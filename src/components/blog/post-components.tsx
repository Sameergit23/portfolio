import type { MDXComponents } from "mdx/types";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";
import { Figure } from "@/components/case-study/figure";
import { Flow } from "@/components/case-study/flow";
import { Checklist, Merge, Steps } from "@/components/case-study/visuals";
import { CodeBlock, CodeFigure, InlineCode } from "@/components/mdx/code";
import { PROSE } from "@/components/mdx/prose";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";

// A post body renders straight into the 12-column page grid, like a case study: text in the
// reading column (6 columns, about 68 characters a line), headings a little wider, and
// figures and quote rules across ten columns, beside the contents list.

function Heading2({ className, ...props }: ComponentPropsWithoutRef<"h2">) {
  return (
    <h2
      {...props}
      className={cn(
        "col-span-4 mt-10 scroll-mt-8 type-h2 text-balance first:mt-0 md:col-span-8 lg:col-span-10 lg:col-start-3",
        className,
      )}
    />
  );
}

function Heading3({ className, ...props }: ComponentPropsWithoutRef<"h3">) {
  return <h3 {...props} className={cn(PROSE, "mt-2 type-h3 text-balance", className)} />;
}

function Paragraph({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return <p {...props} className={cn(PROSE, "type-body-lg", className)} />;
}

function BulletList({ className, ...props }: ComponentPropsWithoutRef<"ul">) {
  return <ul {...props} className={cn(PROSE, "list-disc space-y-2 pl-6 type-body-lg", className)} />;
}

function NumberedList({ className, ...props }: ComponentPropsWithoutRef<"ol">) {
  return <ol {...props} className={cn(PROSE, "list-decimal space-y-2 pl-6 type-body-lg", className)} />;
}

function Link({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  return <TextLink href={href} {...props} />;
}

/** body-lg between 1px rules as wide as a figure. */
function Quote({ className, ...props }: ComponentPropsWithoutRef<"blockquote">) {
  return (
    <blockquote
      {...props}
      className={cn("col-span-full my-6 border-y border-ink py-8 lg:col-span-10 lg:col-start-3", className)}
    />
  );
}

function Rule() {
  return <hr className="col-span-full my-6 border-ink lg:col-span-10 lg:col-start-3" />;
}

/** Markdown images can't say how big they are, so the page couldn't reserve their space. */
function MarkdownImage({ src }: ComponentPropsWithoutRef<"img">) {
  throw new Error(
    `Markdown image "${String(src)}": use <Figure src alt width height caption /> in posts instead.`,
  );
}

function PostFigure(props: ComponentProps<typeof Figure>) {
  return <Figure {...props} monoCaption />;
}

/** Components for post MDX: Markdown elements, highlighted code, <Figure> with a mono caption, and four diagrams from the case studies. */
export const postComponents: MDXComponents = {
  h2: Heading2,
  h3: Heading3,
  p: Paragraph,
  ul: BulletList,
  ol: NumberedList,
  a: Link,
  blockquote: Quote,
  hr: Rule,
  img: MarkdownImage,
  code: InlineCode,
  figure: CodeFigure,
  pre: CodeBlock,
  Figure: PostFigure,
  Flow,
  Steps,
  Merge,
  Checklist,
};
