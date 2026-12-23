import { TransitionLink } from "@/components/transition/transition-link";

type BreadcrumbsProps = {
  /** The pages above this one, e.g. [{ label: "Work", href: "/work" }]. */
  trail: { label: string; href: string }[];
  /** This page. */
  current: string;
  className?: string;
};

/**
 * Where a case study or article sits: "Home / Work / ByteHUB". The structured data says the same.
 * On phones the last part is for screen readers only, as the heading right below repeats it.
 */
export function Breadcrumbs({ trail, current, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-3 type-label">
        {[{ label: "Home", href: "/" }, ...trail].map(({ label, href }) => (
          <li key={href} className="group flex items-center gap-3">
            <TransitionLink
              href={href}
              className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              {label}
            </TransitionLink>
            <span aria-hidden="true" className="text-muted max-md:group-nth-last-2:hidden">
              /
            </span>
          </li>
        ))}
        <li aria-current="page" className="py-2 text-muted max-md:sr-only">
          {current}
        </li>
      </ol>
    </nav>
  );
}
