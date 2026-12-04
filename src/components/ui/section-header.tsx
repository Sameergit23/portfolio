import { cn } from "@/lib/cn";
import { ArrowIcon } from "./arrow-icon";
import { Grid } from "./grid";
import { RevealText } from "./reveal-text";
import { TextLink } from "./text-link";

type SectionHeaderAside =
  | { count: number; note?: string; link?: never }
  | { link: { href: string; label: string }; count?: never; note?: never }
  | { count?: never; note?: never; link?: never };

type SectionHeaderProps = SectionHeaderAside & {
  /** Section index, e.g. "01". */
  number: string;
  title: string;
  /** Heading element; the style is always type-h2. Defaults to h2. */
  as?: "h1" | "h2" | "h3";
  className?: string;
};

/**
 * DESIGN.md section header: 1px ink top rule, mono number in accent, h2 title, and on the
 * right an optional count like "(04)" (with an optional note after it) or a link.
 * Number, title and aside share one row from 1024px; below that the title drops a row.
 */
export function SectionHeader({
  number,
  title,
  as: Heading = "h2",
  count,
  note,
  link,
  className,
}: SectionHeaderProps) {
  const aside =
    count !== undefined ? (
      `(${String(count).padStart(2, "0")})${note ? ` — ${note}` : ""}`
    ) : link ? (
      // The ::after pads the hit area to 44px tall without moving the text.
      <TextLink
        href={link.href}
        className="relative inline-flex items-center gap-2 after:absolute after:inset-x-0 after:-inset-y-3.5"
      >
        {link.label}
        {/* ↗ for a link that leaves the site, → for one that stays. */}
        <ArrowIcon direction={/^https?:/.test(link.href) ? "up-right" : "right"} className="size-3" />
      </TextLink>
    ) : null;

  return (
    <div className={cn("border-t border-ink pt-4", className)}>
      <Grid className="items-start gap-y-4">
        <p className="col-span-1 row-start-1 type-label text-accent md:col-span-2">{number}</p>
        {aside !== null && (
          <p className="col-span-3 col-start-2 row-start-1 justify-self-end text-right type-label md:col-span-6 md:col-start-3 lg:col-span-3 lg:col-start-10">
            {aside}
          </p>
        )}
        {/* The title gives way to the aside when there is one; otherwise it runs to the edge. */}
        <RevealText
          as={Heading}
          text={title}
          className={cn(
            "col-span-4 row-start-2 type-h2 md:col-span-8 lg:col-start-3 lg:row-start-1",
            aside !== null ? "lg:col-span-7" : "lg:col-span-10",
          )}
        />
      </Grid>
    </div>
  );
}
