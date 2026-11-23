import { TransitionLink } from "@/components/transition/transition-link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import type { Post } from "@/content/posts";

type PostNavProps = {
  /** The next older post. */
  previous?: Post;
  /** The next newer post. */
  next?: Post;
};

/** Previous (older) and Next (newer) posts under a 1px rule. Nothing when a post has neither. */
export function PostNav({ previous, next }: PostNavProps) {
  if (!previous && !next) return null;

  return (
    <Container as="nav" aria-label="More notes" className="pb-section">
      <Grid className="gap-y-10 border-t border-ink pt-4">
        {previous && (
          <TransitionLink
            href={`/blog/${previous.slug}`}
            className="group col-span-4 lg:col-span-6"
          >
            <span className="flex items-center gap-2 type-label">
              <ArrowIcon direction="left" className="size-3" />
              Previous
            </span>
            <span className="mt-4 block type-h3 text-balance transition-colors group-hover:text-accent">
              {previous.title}
            </span>
          </TransitionLink>
        )}
        {next && (
          <TransitionLink
            href={`/blog/${next.slug}`}
            className="group col-span-4 text-right md:col-start-5 lg:col-span-6 lg:col-start-7"
          >
            <span className="flex items-center justify-end gap-2 type-label">
              Next
              <ArrowIcon className="size-3" />
            </span>
            <span className="mt-4 block type-h3 text-balance transition-colors group-hover:text-accent">
              {next.title}
            </span>
          </TransitionLink>
        )}
      </Grid>
    </Container>
  );
}
