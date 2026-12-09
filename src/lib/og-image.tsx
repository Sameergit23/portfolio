import { readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { ImageResponse } from "next/og";
import { about } from "@/content/about";
import { site } from "@/content/site";
import { lightTokens } from "@/lib/tokens";

/** Open Graph and Twitter share images: 1200 × 630 PNG. */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// The brand fonts (DESIGN.md) for next/og, from the @fontsource packages: it reads .woff, not
// the .woff2 that next/font serves to browsers. Read once, when the images are built.
const fontFile = (pkg: string, file: string) =>
  readFileSync(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

type Fonts = NonNullable<ConstructorParameters<typeof ImageResponse>[1]>["fonts"];
let fonts: Fonts;

function brandFonts() {
  fonts ??= [
    { name: "Inter Tight", data: fontFile("inter-tight", "inter-tight-latin-500-normal.woff"), weight: 500, style: "normal" },
    { name: "Inter Tight", data: fontFile("inter-tight", "inter-tight-latin-600-normal.woff"), weight: 600, style: "normal" },
    { name: "JetBrains Mono", data: fontFile("jetbrains-mono", "jetbrains-mono-latin-500-normal.woff"), weight: 500, style: "normal" },
  ];
  return fonts;
}

// Sameer's photo for share cards that show it, as a data URL (next/og needs the bytes).
let portrait: string | undefined;

function portraitDataUrl() {
  if (!portrait) {
    const file = readFileSync(join(process.cwd(), "public", about.portrait.src));
    const type = extname(about.portrait.src).toLowerCase() === ".png" ? "image/png" : "image/jpeg";
    portrait = `data:${type};base64,${file.toString("base64")}`;
  }
  return portrait;
}

/** Big titles shrink as they get longer, so even a long post title fits in two or three lines. */
function titleSize(title: string) {
  if (title.length <= 14) return 156;
  if (title.length <= 24) return 120;
  if (title.length <= 40) return 92;
  return 72;
}

type ShareCard = {
  /** The mono line at the top, e.g. "Case study 02". */
  label: string;
  title: string;
  /** One line under the title in muted Inter Tight. */
  subtitle?: string;
  /** Sameer's photo in the right four columns, so shares and search results show his face. */
  photo?: boolean;
};

// The card's grid: 12 columns of 70px between 48px margins, with 24px gutters.
const COLUMN = 70;
const GUTTER = 24;
const span = (columns: number) => columns * COLUMN + (columns - 1) * GUTTER;

/**
 * A DESIGN.md share card: white, the 12 column lines in grid-line grey, the label in mono,
 * a big Inter Tight title ending in a red full stop, and "sameerakhtar.com" in mono under a
 * 1px rule. With `photo`, the text keeps to the left eight columns and the photo fills the
 * right four, from the top margin.
 */
export function shareImage({ label, title, subtitle, photo = false }: ShareCard) {
  const { paper, ink, accent, muted, gridLine } = lightTokens;
  const size = photo ? Math.min(titleSize(title), 120) : titleSize(title);
  const textWidth = photo ? span(8) : undefined;
  const photoWidth = span(4);
  const words = title.split(/\s+/);
  // The red full stop, unless the title already ends with punctuation.
  const stop = /[.!?…]$/.test(title) ? "" : ".";
  const mono = { fontFamily: "JetBrains Mono", fontWeight: 500, fontSize: 22, letterSpacing: 1.3 } as const;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: paper, color: ink, fontFamily: "Inter Tight" }}>
        {/* The page grid: 12 columns, 48px margins, 24px gutters, each column outlined. */}
        <div style={{ position: "absolute", top: 0, right: 48, bottom: 0, left: 48, display: "flex", gap: 24 }}>
          {Array.from({ length: 12 }, (_, index) => (
            <div key={index} style={{ flex: 1, borderLeft: `1px solid ${gridLine}`, borderRight: `1px solid ${gridLine}` }} />
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 48px 48px",
          }}
        >
          <div style={{ display: "flex", maxWidth: textWidth, ...mono, textTransform: "uppercase" }}>{label}</div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: textWidth }}>
            {/* Word by word, so the full stop stays on the last word's line. */}
            <div style={{ display: "flex", flexWrap: "wrap", columnGap: size * 0.24, fontSize: size, fontWeight: 600, lineHeight: 0.98, letterSpacing: size * -0.04 }}>
              {words.map((word, index) => (
                <div key={index} style={{ display: "flex" }}>
                  {word}
                  {index === words.length - 1 && stop && <span style={{ color: accent }}>{stop}</span>}
                </div>
              ))}
            </div>
            {subtitle && (
              <div style={{ display: "flex", marginTop: 28, maxWidth: 1000, fontSize: 36, fontWeight: 500, lineHeight: 1.25, color: muted }}>
                {subtitle.length > 110 ? `${subtitle.slice(0, 107).trimEnd()}…` : subtitle}
              </div>
            )}
          </div>

          <div style={{ display: "flex", borderTop: `1px solid ${ink}`, paddingTop: 18, ...mono }}>
            {new URL(site.url).host}
          </div>
        </div>

        {photo && (
          // eslint-disable-next-line @next/next/no-img-element -- next/og renders a plain <img>.
          <img
            src={portraitDataUrl()}
            alt=""
            width={photoWidth}
            height={Math.round((photoWidth * 5) / 4)}
            style={{ position: "absolute", top: 56, right: 48, objectFit: "cover", objectPosition: "top" }}
          />
        )}
      </div>
    ),
    { ...OG_SIZE, fonts: brandFonts() },
  );
}

/**
 * The favicon and app icons: a black square with "SA" in white Inter Tight and a small red
 * square after it, like the full stop at the end of the site's big headings.
 */
export function iconImage(px: number) {
  const { paper, ink, accent } = lightTokens;
  const fontSize = Math.round(px * 0.5);
  const dot = Math.max(3, Math.round(px * 0.12));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: ink }}>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <div style={{ display: "flex", fontFamily: "Inter Tight", fontWeight: 600, fontSize, lineHeight: 1, letterSpacing: fontSize * -0.04, color: paper }}>
            SA
          </div>
          <div style={{ width: dot, height: dot, marginLeft: Math.round(px * 0.03), marginBottom: Math.round(fontSize * 0.14), background: accent }} />
        </div>
      </div>
    ),
    { width: px, height: px, fonts: brandFonts() },
  );
}
