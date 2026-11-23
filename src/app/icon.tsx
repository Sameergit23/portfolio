import { iconImage } from "@/lib/og-image";

// The favicon (32px) and the larger icons Android and installed web apps use (192px, 512px).
const SIZES = [32, 192, 512];

export function generateImageMetadata() {
  return SIZES.map((px) => ({ id: String(px), size: { width: px, height: px }, contentType: "image/png" }));
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  return iconImage(Number(await id));
}
