import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { ImageBox } from "@/components/ui/image-box";
import { SectionHeader } from "@/components/ui/section-header";
import { about, aboutSections } from "@/content/about";
import OutsideCodeText from "@/content/about/outside-code.mdx";
import { cn } from "@/lib/cn";
import { RISE_FROM } from "@/lib/motion";
import { aboutProse } from "./about-prose";

/** How wide each photo renders: 3 of 12 columns from 1024px, 3 of 8 from 768px, half width below. */
const PHOTO_SIZES = "(min-width: 1440px) 324px, (min-width: 1024px) 23vw, (min-width: 768px) 33vw, 50vw";

/**
 * About › Outside code: a short paragraph, 6 columns wide and in line with the section title,
 * then Sameer's photos (src/content/about.ts › photos) side by side across the same 6 columns,
 * rising in as they scroll into view.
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
          <RiseInView className="mt-12">
            <Grid className="gap-y-6">
              {about.photos.map(({ src, alt }, index) => (
                <div
                  key={src}
                  data-motion=""
                  style={RISE_FROM}
                  className={cn("col-span-2 md:col-span-3", index === 0 && "lg:col-start-3")}
                >
                  <ImageBox src={src} alt={alt} ratio="4/5" sizes={PHOTO_SIZES} placeholder="Photo" />
                </div>
              ))}
            </Grid>
          </RiseInView>
        )}
      </Container>
    </section>
  );
}
