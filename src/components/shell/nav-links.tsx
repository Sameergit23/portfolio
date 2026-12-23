"use client";

import { TransitionLink } from "@/components/transition/transition-link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { navigation, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { useCurrentPath } from "@/lib/use-current-path";

const LINK = "group relative inline-flex h-11 items-center type-label";
/** The line sits just under the word, not at the bottom of the 44px link. */
const LABEL = "relative draw-line [--line-bottom:-4px] [--line-weight:2px]";

/**
 * The main links in the top bar from 1024px, plus the résumé. A 2px line marks the current
 * section and draws under a link on hover or focus. Below 1024px the full-screen menu holds
 * the same links (MenuOverlay).
 */
export function NavLinks({ className }: { className?: string }) {
  const pathname = useCurrentPath();

  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-center gap-5 xl:gap-8">
        {navigation.map(({ label, href }) => {
          const exact = pathname === href;
          const current = exact || (href !== "/" && pathname.startsWith(`${href}/`));
          return (
            <li key={href}>
              <TransitionLink
                href={href}
                aria-current={exact ? "page" : current ? "true" : undefined}
                className={LINK}
              >
                <span className={cn(LABEL, current && "after:transform-none! after:opacity-100!")}>{label}</span>
              </TransitionLink>
            </li>
          );
        })}
        <li>
          <a
            href={site.resume.href}
            download={site.resume.download || undefined}
            className={cn(LINK, "gap-2")}
          >
            <span className={LABEL}>Résumé</span>
            {site.resume.srSuffix && <span className="sr-only">{site.resume.srSuffix}</span>}
            <ArrowIcon direction={site.resume.arrow} className="size-3" />
          </a>
        </li>
      </ul>
    </nav>
  );
}
