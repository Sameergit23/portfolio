import { getImageProps } from "next/image";
import { heroPortrait } from "@/content/home";
import { PORTRAIT_SIZES } from "./portrait-sizes";

/**
 * Loads the portrait and its paper early where they're on the first screen, from 768px. On phones
 * they're below it, so there they wait for the layout (`loading="lazy"` in portrait-scene.tsx) and
 * leave the connection to the text's styles and fonts.
 */
export function PortraitPreload() {
  const { src, width, height, paper } = heroPortrait;
  return [paper.red, src].map((file) => {
    const { srcSet, sizes } = getImageProps({ src: file, alt: "", width, height, sizes: PORTRAIT_SIZES }).props;
    return (
      <link
        key={file}
        rel="preload"
        as="image"
        media="(min-width: 768px)"
        imageSrcSet={srcSet}
        imageSizes={sizes}
        fetchPriority={file === src ? "high" : undefined}
      />
    );
  });
}
