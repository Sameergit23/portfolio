import { hero } from "@/content/home";
import { site } from "@/content/site";
import { OG_CONTENT_TYPE, OG_SIZE, shareImage } from "@/lib/og-image";

// The default share image, for every page without its own (case studies and posts have one).
export const alt = `${site.name} — ${site.role}, ${site.location.city}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return shareImage({
    label: `${site.role} · ${site.location.short}`,
    title: site.name,
    subtitle: hero.headingLines.join(" ").replace(/\s+/g, " ") + ".",
  });
}
