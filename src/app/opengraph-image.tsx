import { hero } from "@/content/home";
import { site } from "@/content/site";
import { DEFAULT_SHARE_ALT } from "@/lib/metadata";
import { OG_CONTENT_TYPE, OG_SIZE, shareImage } from "@/lib/og-image";

// The default share image, for every page without its own (case studies and posts have one).
// It carries Sameer's photo, so links and search results for his name show his face. Pages that
// set their own Open Graph fields name it through pageMetadata() (src/lib/metadata.ts).
export const alt = DEFAULT_SHARE_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return shareImage({
    label: `${site.role} · ${site.location.short}`,
    title: site.name,
    subtitle: hero.headingLines.join(" ").replace(/\s+/g, " ") + ".",
    photo: true,
  });
}
