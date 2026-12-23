import { Gallery } from "@/components/sections/gallery";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutSections } from "@/content/about";
import { gallery, galleryFilters } from "@/content/gallery";

/** About › Gallery: every photo, with a filter once two categories have one. Nothing without photos. */
export function GallerySection({ number }: { number: string }) {
  if (gallery.length === 0) return null;

  return (
    <section id="gallery" className="scroll-mt-4">
      <Container className="pb-section">
        <SectionHeader number={number} title={aboutSections.gallery.title} count={gallery.length} />
        <Grid className="mt-8 md:mt-12">
          <div className="col-span-full lg:col-span-10 lg:col-start-3">
            <Gallery items={gallery} filters={galleryFilters} />
          </div>
        </Grid>
      </Container>
    </section>
  );
}
