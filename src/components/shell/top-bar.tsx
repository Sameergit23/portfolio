import { CommandHint } from "@/components/command/command-hint";
import { TransitionLink } from "@/components/transition/transition-link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { site } from "@/content/site";
import { Clock } from "./clock";
import { MenuButton } from "./menu-button";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

/**
 * DESIGN.md top bar. From 1024px: name and role (links home) | the main links and résumé |
 * search and theme. Below that the links live in the full-screen menu: name | live Indore clock
 * (from 480px) | résumé (from 640px), search (from 768px) and the Menu button.
 */
export function TopBar() {
  return (
    <header id="top" className="border-b border-ink">
      <Container className="flex h-16 items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr] lg:grid-cols-[auto_1fr_auto] lg:gap-6">
        <TransitionLink href="/" className="flex min-h-11 flex-col justify-center justify-self-start">
          <span className="text-[16px] leading-tight font-semibold">{site.name}</span>
          <span className="type-label">{site.role}</span>
        </TransitionLink>
        <Clock className="hidden xs:block lg:hidden" />
        <NavLinks className="hidden justify-self-end lg:block xl:justify-self-center" />
        {/* Kept within its column (gap tightened at 768–1023px), so the clock stays centred. */}
        <div className="flex items-center gap-4 justify-self-end whitespace-nowrap">
          <TextLink
            href={site.resume.href}
            download={site.resume.download || undefined}
            className="hidden min-h-11 items-center gap-2 type-label sm:inline-flex lg:hidden"
          >
            Résumé
            {site.resume.srSuffix && <span className="sr-only">{site.resume.srSuffix}</span>}
            <ArrowIcon direction={site.resume.arrow} className="size-3" />
          </TextLink>
          <CommandHint className="hidden md:inline-flex" />
          <ThemeToggle className="hidden lg:inline-grid" />
          <MenuButton className="lg:hidden" />
        </div>
      </Container>
    </header>
  );
}
