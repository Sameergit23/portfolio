import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * The three objects around the portrait, from the back to the front: a chrome ring, a silver
 * asterisk and a black keycap. They're finished pictures of 3D models (docs/HERO_PORTRAIT.md),
 * so no 3D library loads. `width` and `height` are the files' own.
 */
const OBJECTS = [
  { name: "ring", width: 320, height: 249 },
  { name: "asterisk", width: 289, height: 320 },
  { name: "keycap", width: 320, height: 299 },
] as const;

const FOLDER = "/images/home";

/**
 * The objects themselves. `lit` adds each one's second picture, lit from the right, which fades
 * in as the pointer moves that way; it's left out until a mouse is there to use it.
 */
export function FloatingObjects({ lit }: { lit: boolean }) {
  return OBJECTS.map(({ name, width, height }) => (
    <span key={name} aria-hidden="true" className={cn("portrait-object", `portrait-${name}`)}>
      <span>
        <span className="portrait-object-float">
          <Image src={`${FOLDER}/${name}.webp`} alt="" width={width} height={height} unoptimized className="h-auto w-full" />
          {lit && (
            <Image
              src={`${FOLDER}/${name}-lit.webp`}
              alt=""
              width={width}
              height={height}
              unoptimized
              className="portrait-object-lit h-auto w-full"
            />
          )}
        </span>
      </span>
    </span>
  ));
}

/** The shadows they throw on the card (backgrounds in portrait.css). */
export function FloatingShadows() {
  return OBJECTS.map(({ name, width, height }) => (
    <div key={name} style={{ aspectRatio: `${width} / ${height}` }} className={cn("portrait-drop", `portrait-${name}`)} />
  ));
}
