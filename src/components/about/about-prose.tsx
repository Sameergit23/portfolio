import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import { TextLink } from "@/components/ui/text-link";

function Paragraph({ children }: ComponentPropsWithoutRef<"p">) {
  return <p className="type-body-lg">{children}</p>;
}

function Link({ href = "", children }: ComponentPropsWithoutRef<"a">) {
  return <TextLink href={href}>{children}</TextLink>;
}

/** Markdown elements for the About page's MDX text: body-lg paragraphs and text links. */
export const aboutProse: MDXComponents = { p: Paragraph, a: Link };
