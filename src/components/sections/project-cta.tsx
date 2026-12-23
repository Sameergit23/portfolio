import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { RevealText } from "@/components/ui/reveal-text";
import { TextLink } from "@/components/ui/text-link";
import { site } from "@/content/site";
import { getBookingUrl, getWhatsAppUrl } from "@/lib/booking";

type ProjectCtaProps = {
  heading: string;
  /** One line under the heading. */
  text?: string;
};

/**
 * Closing block for a page: a big heading, the red "Start a project" button and the other ways
 * in. "Book a free 20-minute call" and "WhatsApp" show only once they're set up (.env.example);
 * email always works. List the page in src/content/site.ts › pagesWithOwnCta, so the footer
 * drops its own red button there.
 */
export function ProjectCta({ heading, text }: ProjectCtaProps) {
  const bookingUrl = getBookingUrl();
  const whatsAppUrl = getWhatsAppUrl();

  return (
    <section id="start">
      <Container className="pb-section">
        <div className="border-t border-ink pt-10 md:pt-12">
          <RevealText text={heading} className="type-h1 text-balance" />
          {text && <p className="mt-6 type-body-lg">{text}</p>}
          {/* Full-width buttons on phones, side by side from 640px. */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/contact" className="w-full sm:w-auto">
              Start a project
            </Button>
            {bookingUrl && (
              <Button variant="secondary" href={bookingUrl} className="w-full sm:w-auto">
                Book a free 20-minute call
              </Button>
            )}
            <ul className="flex flex-wrap gap-x-6 sm:px-2">
              <li>
                <TextLink href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center type-label">
                  Email me
                </TextLink>
              </li>
              {whatsAppUrl && (
                <li>
                  <TextLink href={whatsAppUrl} className="inline-flex min-h-11 items-center type-label">
                    WhatsApp
                  </TextLink>
                </li>
              )}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
