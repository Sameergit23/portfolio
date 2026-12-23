import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import Script from "next/script";
import { ClickTracker } from "@/components/analytics/click-tracker";
import { VercelAnalytics } from "@/components/analytics/vercel-analytics";
import { AskAboutMe } from "@/components/chat/ask-about-me";
import { CommandPaletteProvider } from "@/components/command/command-palette";
import { MotionProvider } from "@/components/motion/motion-provider";
import { Footer } from "@/components/shell/footer";
import { MenuProvider } from "@/components/shell/menu-provider";
import { SkipLink } from "@/components/shell/skip-link";
import { TopBar } from "@/components/shell/top-bar";
import { PageTransitionProvider } from "@/components/transition/page-transition";
import { getCommandData } from "@/content/command-data";
import { site } from "@/content/site";
import { getChatConfig } from "@/lib/chat/config";
import { fontDisplay, fontMono, fontSans } from "@/lib/fonts";
import { FEED_LINK, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

// Marks Apple devices before the first paint, so shortcut hints read ⌘K there and Ctrl K
// elsewhere (the `mac:` variant in globals.css).
const PLATFORM_SCRIPT = `try{var p=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||"";if(/mac|iphone|ipad|ipod/i.test(p))document.documentElement.dataset.platform="mac"}catch(e){}`;

// Site-wide defaults. Every page sets its own title, description, canonical URL and social
// fields through pageMetadata() (src/lib/metadata.ts); these cover anything that doesn't (404).
export const metadata: Metadata = {
  // Makes canonical, Open Graph and share-image URLs absolute: https://sameerakhtar.com.
  metadataBase: new URL(getSiteUrl()),
  title: { default: SITE_TITLE, template: `%s — ${site.name}` },
  description: SITE_DESCRIPTION,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { types: FEED_LINK },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", title: SITE_TITLE, description: SITE_DESCRIPTION },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const commandData = getCommandData();
  // "Ask about me" exists only when its AI provider is configured (.env.example). Read when
  // the pages are built, so rebuild after setting or removing AI_API_KEY.
  const chatEnabled = getChatConfig() !== null;
  // Analytics, all cookieless (no cookies, nothing stored in the browser), so no consent
  // banner is needed: Umami when UMAMI_WEBSITE_ID is set; otherwise Vercel Web Analytics and
  // Speed Insights, which only exist on Vercel (elsewhere their script would 404).
  const umamiWebsiteId = process.env.UMAMI_WEBSITE_ID?.trim();
  const umamiScript = process.env.UMAMI_SCRIPT_URL?.trim() || "https://cloud.umami.is/script.js";
  const onVercel = process.env.VERCEL === "1";

  return (
    // next-themes and the platform script set attributes on <html> before hydration, hence
    // suppressHydrationWarning.
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PLATFORM_SCRIPT }} />
        {/* Without JavaScript, show what Motion would have revealed. */}
        <noscript>
          <style>{"[data-motion]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      {/* Column layout keeps the footer at the bottom of short pages. */}
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>
            <PageTransitionProvider>
              <MenuProvider>
                <CommandPaletteProvider projects={commandData.projects} posts={commandData.posts}>
                  <SkipLink />
                  <TopBar />
                  {/* tabIndex lets the skip link move focus here. */}
                  <main id="main" tabIndex={-1} className="flex-1 focus:outline-hidden">
                    {children}
                  </main>
                  <Footer roomForChat={chatEnabled} />
                  {/* Also adds "Ask about me" to the command palette while it's mounted. */}
                  {chatEnabled && <AskAboutMe />}
                </CommandPaletteProvider>
              </MenuProvider>
            </PageTransitionProvider>
          </MotionProvider>
        </ThemeProvider>
        {(umamiWebsiteId || onVercel) && <ClickTracker />}
        {umamiWebsiteId ? (
          // data-domains: only the live site is counted, not local or preview visits.
          <Script
            src={umamiScript}
            data-website-id={umamiWebsiteId}
            data-domains={new URL(site.url).host}
            strategy="afterInteractive"
          />
        ) : (
          onVercel && <VercelAnalytics />
        )}
      </body>
    </html>
  );
}
