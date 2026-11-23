import { ArrowIcon, type ArrowDirection } from "@/components/ui/arrow-icon";
import { Container } from "@/components/ui/container";
import { RevealText } from "@/components/ui/reveal-text";
import { TextLink } from "@/components/ui/text-link";
import { contactPage } from "@/content/contact";
import { site } from "@/content/site";
import { getBookingUrl } from "@/lib/booking";
import { CopyButton } from "./copy-button";

type DirectOption = {
  label: string;
  href: string;
  arrow: ArrowDirection;
  download?: boolean;
  /** Extra words for screen readers, e.g. " (PDF)". */
  srSuffix?: string;
};

/**
 * /contact top: the display heading, the email as a huge link with a Copy button beside it,
 * then a row of direct options. "Book a call" shows only when NEXT_PUBLIC_BOOKING_URL is set.
 */
export function ContactHero() {
  const [emailUser, emailDomain] = site.email.split("@");
  const bookingUrl = getBookingUrl();
  const options: DirectOption[] = [
    ...site.social.map(({ label, href }) => ({ label, href, arrow: "up-right" as const })),
    { label: "Résumé", ...site.resume },
    ...(bookingUrl ? [{ label: "Book a call", href: bookingUrl, arrow: "up-right" as const }] : []),
  ];

  return (
    <Container as="header" className="pt-12 pb-section md:pt-16">
      <RevealText
        as="h1"
        trigger="load"
        text={contactPage.heading}
        accentStop
        className="mt-16 type-display lg:mt-24"
      />
      {/* On phones the address wraps after the @ and the button drops below it. */}
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-10">
        <TextLink
          href={`mailto:${site.email}`}
          // The padding keeps the tap target at least 44px tall at the smallest size.
          className="inline-block py-1.5 font-display text-[length:clamp(32px,6vw,72px)] leading-[1.1] font-medium tracking-[-0.02em] decoration-[length:0.04em] underline-offset-[0.14em] [overflow-wrap:anywhere]"
        >
          {emailUser}@<wbr />
          {emailDomain}
        </TextLink>
        <CopyButton text={site.email} label="email address" />
      </div>
      <ul aria-label="Other ways to reach me" className="mt-8 flex flex-wrap gap-x-8 gap-y-1">
        {options.map(({ label, href, arrow, download, srSuffix }) => (
          <li key={label}>
            <TextLink
              href={href}
              download={download || undefined}
              className="inline-flex min-h-11 items-center gap-2 type-label"
            >
              {label}
              {srSuffix && <span className="sr-only">{srSuffix}</span>}
              <ArrowIcon direction={arrow} className="size-3" />
            </TextLink>
          </li>
        ))}
      </ul>
    </Container>
  );
}
