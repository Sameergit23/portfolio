import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { RevealText } from "@/components/ui/reveal-text";
import { getBookingUrl } from "@/lib/booking";

type ProjectCtaProps = {
  heading: string;
};

/**
 * Closing block for a page: a big heading, the red "Start a project" button and, when
 * NEXT_PUBLIC_BOOKING_URL is set, a secondary "Book a call". List the page in
 * src/content/site.ts › pagesWithOwnCta, so the footer drops its own red button there.
 */
export function ProjectCta({ heading }: ProjectCtaProps) {
  const bookingUrl = getBookingUrl();

  return (
    <section>
      <Container className="pb-section">
        <div className="border-t border-ink pt-12 md:pt-16">
          <RevealText text={heading} className="type-h1 text-balance" />
          {/* Full-width buttons on phones, side by side from 640px. */}
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Button href="/contact" className="w-full sm:w-auto">
              Start a project
            </Button>
            {bookingUrl && (
              <Button variant="secondary" href={bookingUrl} className="w-full sm:w-auto">
                Book a call
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
