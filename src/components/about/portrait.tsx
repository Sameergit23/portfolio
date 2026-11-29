import { existsSync } from "node:fs";
import { join } from "node:path";
import { ImageBox } from "@/components/ui/image-box";
import { about } from "@/content/about";

/** How wide the portrait renders: 4 of 12 columns from 1024px, 3 of 8 from 768px, full width below. */
const SIZES = "(min-width: 1440px) 432px, (min-width: 1024px) 30vw, (min-width: 768px) 33vw, 100vw";

/**
 * The About portrait: the photo from public/ once the file exists (src/content/about.ts ›
 * portrait), otherwise a 4:5 "Photo" slot. The check runs while the page prerenders, so
 * rebuild after adding the photo; `next dev` picks it up on reload.
 */
export function Portrait({ className }: { className?: string }) {
  const { src, alt, focus } = about.portrait;
  const hasPhoto = existsSync(join(process.cwd(), "public", src));

  return (
    <ImageBox
      src={hasPhoto ? src : ""}
      alt={alt}
      ratio="4/5"
      sizes={SIZES}
      placeholder="Photo"
      focus={focus}
      eager
      className={className}
    />
  );
}
