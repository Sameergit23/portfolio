import { iconImage } from "@/lib/og-image";

// The home screen icon on iPhone and iPad; iOS rounds the corners itself.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return iconImage(size.width);
}
