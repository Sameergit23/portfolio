import { cn } from "@/lib/cn";
import { stackIcon } from "@/lib/stack-icons";

type StackMarkProps = {
  /** One technology, e.g. "Next.js". */
  name: string;
  /** Sets the size, e.g. "size-4". */
  className?: string;
};

/**
 * A technology's logo in the current text colour, or a letter badge when it has none (e.g.
 * Cashfree, Argon2id). Decorative: the name is always written next to it. Inside a
 * `group/marks` row it turns accent and lifts 2px while the row is hovered (200ms; no lift with
 * reduced motion).
 */
export function StackMark({ name, className }: StackMarkProps) {
  const icon = stackIcon(name);
  const mark = cn(
    "shrink-0 transition-[color,translate] group-hover/marks:text-accent motion-safe:group-hover/marks:-translate-y-0.5",
    className,
  );

  if (!icon) {
    // The letter is CSS content, so it isn't part of the row's text when copied or read aloud.
    return (
      <span
        aria-hidden="true"
        data-letter={name.trim().charAt(0)}
        className={cn(
          mark,
          "type-label inline-grid place-items-center border border-current leading-none before:content-[attr(data-letter)]",
        )}
      />
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={cn(mark, "fill-current")}>
      <path d={icon.path} />
    </svg>
  );
}
