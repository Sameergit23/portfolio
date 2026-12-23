import { TransitionLink } from "@/components/transition/transition-link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Container } from "@/components/ui/container";

/**
 * The strip that closes a case study or an article: one line between 1px rules, linking to the
 * enquiry form. A text link rather than a red button, so the footer's "Start a project" stays
 * the one red button.
 */
export function CtaStrip({ text }: { text: string }) {
  return (
    <Container className="pb-section">
      <TransitionLink
        href="/contact"
        className="group flex items-center justify-between gap-6 border-y border-ink py-8 md:py-12"
      >
        <span className="type-h3 text-balance transition-colors group-hover:text-accent">{text}</span>
        <ArrowIcon className="size-8 stroke-[1.25] transition-[color,translate] group-hover:text-accent motion-safe:group-hover:translate-x-1" />
      </TransitionLink>
    </Container>
  );
}
