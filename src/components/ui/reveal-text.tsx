import { RevealLines } from "./reveal-lines";
import { RevealTextOnView } from "./reveal-text-on-view";

type RevealTextProps = {
  /** The text. Each "\n" (or array entry) starts a new line, and each line reveals on its own. */
  text: string | readonly string[];
  /** Element to render. Defaults to h2. */
  as?: "h1" | "h2" | "h3" | "p";
  /** Add a full stop in accent after the last line (DESIGN.md). */
  accentStop?: boolean;
  /**
   * view (default): the lines rise, once, as the heading scrolls into view (Motion).
   * load: they rise as soon as the page paints, in CSS with no JavaScript. Use it for the
   * heading at the top of a page, so the largest text on screen isn't held back until the
   * page has hydrated.
   */
  trigger?: "view" | "load";
  /** For aria-labelledby, e.g. a form named by its heading. */
  id?: string;
  className?: string;
};

/**
 * DESIGN.md heading reveal: each line slides up from behind an overflow mask over 600ms, 80ms
 * after the line above. With prefers-reduced-motion it's a 150ms fade; without JavaScript the
 * text simply shows (see the <noscript> rule in the root layout).
 */
export function RevealText({
  text,
  as: Tag = "h2",
  accentStop = false,
  trigger = "view",
  id,
  className,
}: RevealTextProps) {
  const lines = typeof text === "string" ? text.split("\n") : text;

  if (trigger === "view") {
    return (
      <RevealTextOnView as={Tag} lines={lines} accentStop={accentStop} id={id} className={className} />
    );
  }

  return (
    <Tag id={id} className={className}>
      <RevealLines lines={lines} accentStop={accentStop} mode="load" />
    </Tag>
  );
}
