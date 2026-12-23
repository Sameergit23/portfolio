import { TransitionLink } from "@/components/transition/transition-link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Container } from "@/components/ui/container";
import { getServices } from "@/content/services";

/** The services behind a case study or an article, each a ruled link to its block on /services. */
export function RelatedServices({ slugs }: { slugs: readonly string[] }) {
  if (slugs.length === 0) return null;

  return (
    <Container as="section" aria-labelledby="related-services" className="pb-section">
      <h2 id="related-services" className="type-label text-muted">
        Related services
      </h2>
      <ul className="mt-4 grid gap-x-5 border-b border-ink md:grid-cols-2 lg:grid-cols-3 lg:gap-x-6">
        {getServices(slugs).map(({ slug, name, summary }) => (
          <li key={slug} className="border-t border-ink">
            <TransitionLink
              href={`/services#${slug}`}
              className="group flex h-full flex-col py-4 transition-colors hover:text-accent"
            >
              <span className="flex items-center justify-between gap-4 text-[20px] leading-tight font-semibold">
                {name}
                <ArrowIcon className="transition-transform motion-safe:group-hover:translate-x-1" />
              </span>
              <span className="mt-2 text-muted">{summary}</span>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </Container>
  );
}
