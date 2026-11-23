import type { ComponentPropsWithoutRef } from "react";
import { TransitionLink } from "@/components/transition/transition-link";
import { cn } from "@/lib/cn";

type TextLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  /**
   * Internal pages ("/work") play the page transition. Anything else is a plain <a>: other
   * sites, downloads, and files such as /rss.xml.
   */
  href: string;
  /** default: on paper, accent on hover. inverse: on an ink or accent block. */
  tone?: "default" | "inverse";
};

const toneClasses = {
  default: "hover:text-accent",
  // Accent text would fail contrast on ink and vanish on accent, so the underline fades instead.
  inverse: "hover:decoration-transparent",
};

/** DESIGN.md text link: underline with a 4px offset; accent on hover. */
export function TextLink({ href, tone = "default", className, children, ...props }: TextLinkProps) {
  const classes = cn("underline underline-offset-4 transition-colors", toneClasses[tone], className);

  const isFile = /\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0]);
  if (href.startsWith("/") && !isFile && props.download === undefined) {
    return (
      <TransitionLink href={href} className={classes} {...props}>
        {children}
      </TransitionLink>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
