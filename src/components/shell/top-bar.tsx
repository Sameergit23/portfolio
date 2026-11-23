import { CommandHint } from "@/components/command/command-hint";
import { TransitionLink } from "@/components/transition/transition-link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { site } from "@/content/site";
import { Clock } from "./clock";
import { MenuButton } from "./menu-button";
import { ThemeToggle } from "./theme-toggle";

/**
 * DESIGN.md top bar: name and role (links home) | live Indore clock | résumé, search, theme +
 * Menu. Under 480px only the name and Menu stay; the résumé link joins from 640px and the
 * search shortcut from 768px, where they fit beside a centred clock. Below 1280px the theme
 * toggle lives in the menu instead (see MenuOverlay).
 */
export function TopBar() {
  return (
    <header className="border-b border-ink">
      <Container className="flex h-16 items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        <TransitionLink href="/" className="flex min-h-11 flex-col justify-center justify-self-start">
          <span className="text-[16px] leading-tight font-semibold">{site.name}</span>
          <span className="type-label">{site.role}</span>
        </TransitionLink>
        <Clock className="hidden xs:block" />
        {/* Kept within its column (gap tightened at 768–1023px), so the clock stays centred. */}
        <div className="flex items-center gap-6 justify-self-end whitespace-nowrap md:max-lg:gap-4">
          <TextLink
            href={site.resume.href}
            download={site.resume.download || undefined}
            className="hidden min-h-11 items-center gap-2 type-label sm:inline-flex"
          >
            Résumé
            {site.resume.srSuffix && <span className="sr-only">{site.resume.srSuffix}</span>}
            <ArrowIcon direction={site.resume.arrow} className="size-3" />
          </TextLink>
          <CommandHint className="hidden md:inline-flex" />
          <ThemeToggle className="hidden xl:flex" />
          <MenuButton />
        </div>
      </Container>
    </header>
  );
}
