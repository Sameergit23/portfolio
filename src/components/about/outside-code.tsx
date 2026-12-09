import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { ImageBox } from "@/components/ui/image-box";
import { SectionHeader } from "@/components/ui/section-header";
import { about, aboutSections } from "@/content/about";
import OutsideCodeText from "@/content/about/outside-code.mdx";
import { aboutProse } from "./about-prose";

/** How wide each photo renders: 3 of 12 columns from 1024px, 3 of 8 from 768px, half width below. */
const PHOTO_SIZES = "(min-width: 1440px) 324px, (min-width: 1024px) 23vw, (min-width: 768px) 33vw, 50vw";

/**
 * About › Outside code: a short paragraph, 6 columns wide and in line with the section title,
 * then Sameer's photos (src/content/about.ts › photos) side by side across the same 6 columns.
 */
export function OutsideCode({ number }: { number: string }) {
  const { title } = aboutSections.outsideCode;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} />
        <Grid className="mt-12">
          <div className="col-span-4 space-y-6 md:col-span-6 lg:col-start-3">
            <OutsideCodeText components={aboutProse} />
          </div>
        </Grid>
        {about.photos.length > 0 && (
          <Grid className="mt-12 gap-y-6">
            {about.photos.map(({ src, alt }, index) => (
              <ImageBox
                key={src}
                src={src}
                alt={alt}
                ratio="4/5"
                sizes={PHOTO_SIZES}
                placeholder="Photo"
                className={index === 0 ? "col-span-2 md:col-span-3 lg:col-start-3" : "col-span-2 md:col-span-3"}
              />
            ))}
          </Grid>
        )}
      </Container>
    </section>
  );
}
