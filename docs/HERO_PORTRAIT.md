# The 3D portrait on Home

Sameer's portrait as a card with depth: it follows the pointer, turns over to tell how ByteHUB began, and has three controls underneath. It uses CSS 3D transforms and finished pictures. There is no 3D library and no new package.

## Change it

| What | Where |
| --- | --- |
| The words on the back, the alt text, the files | `heroPortrait` in `src/content/home.ts` |
| Depth, sizes, positions, floating, the entrance | `src/app/portrait.css` |
| How closely it follows the pointer | `src/components/portrait/use-parallax.ts` |
| The controls | `src/components/portrait/portrait-controls.tsx` |

Everything in `portrait.css` is in `cqw`, hundredths of the frame's width, so it scales with the frame.

## The pictures (`public/images/home/`)

- `sameer-akhtar-portrait.webp`: cut out of the photo Sameer sent, at its own size. The yellow was taken away by its colour, so the face, hair, outline and sparkles are the photo's own pixels. Nothing was redrawn or generated.
- `paper-red.webp`, `paper-original.webp`: the photo's own crumpled paper. The part behind him, and the two drawn arrows, were filled in from the creases beside them. The red one's typical tone is exactly #E4002B.
- `ring`, `asterisk`, `keycap`: 3D models rendered once in neutral studio light. Each has a second picture (`-lit`) with the light on the right, which fades in as the mouse moves right, so the reflections really change. Touch screens and small devices skip those.
- `*-shadow.webp`: soft silhouettes, 1 to 2 KB each.

A different photo needs its own cutout with the same 736 x 978 framing, or new numbers under "His picture" in `portrait.css`.

## Who gets what

- **Mouse:** the card follows the pointer anywhere in the hero. A click flips it, Escape flips it back.
- **Touch:** a tap flips it, a sideways drag tilts it, an up or down drag scrolls the page.
- **Phones:** it starts below the first screen, so its pictures load after the text's styles, there is no entrance, and floating starts when it comes into view. Larger screens load the two main pictures early (`portrait-preload.tsx`).
- **Keyboard and screen readers:** the Flip portrait button does the same as a click. Only the side that faces the visitor is read.
- **Reduced motion:** no tilt and no floating unless the visitor presses Play. The flip is a short fade.
- **No JavaScript:** the finished picture, without controls.
