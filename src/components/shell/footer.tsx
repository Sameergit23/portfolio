import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { RevealText } from "@/components/ui/reveal-text";
import { TextLink } from "@/components/ui/text-link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Clock } from "./clock";
import { FooterStartProject } from "./footer-start-project";

const [emailUser, emailDomain] = site.email.split("@");

/**
 * The footer's block, for anything that sits on it (the styleguide shows the inverse tone on
 * one): ink in light mode. In dark mode an ink block would be a pale slab, so it turns surface
 * with a 1px top rule to stay separate from the page.
 */
export const FOOTER_BLOCK =
  "bg-ink text-paper focus-ring-paper dark:border-t dark:border-ink dark:bg-surface dark:text-ink dark:[--focus-ring:var(--ink)]";

type FooterProps = {
  /** "Ask about me" floats in the bottom right corner, so the last row ends above it. */
  roomForChat?: boolean;
};

/** DESIGN.md footer: the closing line, email, both actions and social links. */
export function Footer({ roomForChat = false }: FooterProps) {
  return (
    <footer className={FOOTER_BLOCK}>
      <Container className={cn("pt-section", roomForChat ? "pb-24" : "pb-8")}>
        <p className="type-label">Contact</p>
        {/* The full stop sits on a dark block in both themes, so it takes the dark theme's accent:
            #E4002B on ink is only 4.1:1. Two lines, so they reveal one after the other. */}
        <div data-theme="dark">
          <RevealText text={["Let’s build", "something"]} accentStop className="mt-8 type-display" />
        </div>
        <p className="mt-12">
          <TextLink tone="inverse" href={`mailto:${site.email}`} className="type-h3 md:type-h2">
            {/* <wbr> lets a long address break after the @ on narrow screens. */}
            {emailUser}@<wbr />
            {emailDomain}
          </TextLink>
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <FooterStartProject />
          <Button
            tone="inverse"
            variant="secondary"
            href={site.resume.href}
            download={site.resume.download || undefined}
            arrow={site.resume.arrow}
          >
            Download résumé
          </Button>
        </div>
        <div className="mt-section flex flex-col gap-2 border-t border-paper pt-6 md:flex-row md:items-center md:justify-between dark:border-ink">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <p className="type-label">
              © {site.copyrightYear} {site.name}
            </p>
            <Clock />
          </div>
          <ul className="flex flex-wrap gap-x-6">
            {site.social.map(({ label, href }) => (
              <li key={href}>
                <TextLink tone="inverse" href={href} className="inline-flex min-h-11 items-center type-label">
                  {label}
                </TextLink>
              </li>
            ))}
            <li>
              {/* A plain link to the top bar, so it works by keyboard and without JavaScript. */}
              <TextLink
                tone="inverse"
                href="#top"
                className="inline-flex min-h-11 items-center gap-2 type-label"
              >
                Back to top
                <ArrowIcon direction="up" className="size-3" />
              </TextLink>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
