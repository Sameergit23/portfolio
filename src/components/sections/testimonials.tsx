import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { testimonials } from "@/content/testimonials";

type TestimonialsProps = {
  /** The section's index on the page, e.g. "05". */
  number: string;
  title: string;
};

/**
 * What clients say, on Home and /services: one bordered card per testimonial, three across from
 * 1024px and two from 768px. Photo, company, project type, video and the link that proves it are
 * each optional. Renders nothing while src/content/testimonials.ts is empty.
 */
export function Testimonials({ number, title }: TestimonialsProps) {
  if (testimonials.length === 0) return null;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} count={testimonials.length} />
        <Grid as="ul" className="mt-12 gap-y-6">
          {testimonials.map(({ quote, name, role, company, category, photo, videoUrl, verifyUrl }) => (
            <li key={quote} className="col-span-4">
              <figure className="flex h-full flex-col justify-between gap-10 border border-ink p-6 md:p-8">
                <div>
                  {category && <p className="mb-4 type-label text-muted">{category}</p>}
                  <blockquote className="type-body-lg">
                    <p>“{quote}”</p>
                  </blockquote>
                </div>
                <figcaption className="flex items-start gap-4">
                  {photo && (
                    // The name is beside it, so the photo adds nothing for screen readers.
                    <Image src={photo} alt="" width={56} height={56} className="size-14 shrink-0 object-cover" />
                  )}
                  <span>
                    <span className="block font-medium">{name}</span>
                    <span className="block text-muted">{company ? `${role}, ${company}` : role}</span>
                    {(videoUrl || verifyUrl) && (
                      <span className="flex gap-x-4">
                        {videoUrl && (
                          <TextLink href={videoUrl} className="inline-flex min-h-11 items-center">
                            Watch<span className="sr-only"> {name}’s video</span>
                          </TextLink>
                        )}
                        {verifyUrl && (
                          <TextLink href={verifyUrl} className="inline-flex min-h-11 items-center">
                            Verify<span className="sr-only"> {name}’s testimonial</span>
                          </TextLink>
                        )}
                      </span>
                    )}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </Grid>
      </Container>
    </section>
  );
}
