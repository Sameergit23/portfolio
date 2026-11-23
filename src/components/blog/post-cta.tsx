import { TransitionLink } from "@/components/transition/transition-link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Container } from "@/components/ui/container";
import { postCta } from "@/content/notes";

/**
 * The strip that closes every post: one line between 1px rules, linking to /contact. A text
 * link rather than a red button, so the footer's "Start a project" stays the one red button.
 */
export function PostCta() {
  return (
    <Container className="pb-section">
      <TransitionLink
        href={postCta.href}
        className="group flex items-center justify-between gap-6 border-y border-ink py-8 md:py-12"
      >
        <span className="type-h3 text-balance transition-colors group-hover:text-accent">
          {postCta.text}
        </span>
        <ArrowIcon className="size-8 stroke-[1.25] transition-[color,translate] group-hover:text-accent motion-safe:group-hover:translate-x-1" />
      </TransitionLink>
    </Container>
  );
}
