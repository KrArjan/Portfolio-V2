import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Instrument_Serif, Geist_Mono } from "next/font/google";
import { profile, seo } from "@/data/profile";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION, KEYWORDS, FULL_NAME, structuredData } from "@/data/site";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz"], // optical size only: the width axis would add weight nobody sees
  display: "swap",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const body = Geist_Mono({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-serif",
  display: "swap",
  preload: false, // one small detail far down the page
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s · ${FULL_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: `${FULL_NAME} — Portfolio`,
  keywords: KEYWORDS,
  authors: [{ name: FULL_NAME, url: SITE_URL }],
  creator: FULL_NAME,
  publisher: FULL_NAME,
  category: "technology",
  alternates: { canonical: "/" },
  formatDetection: { email: false, telephone: false, address: false },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${FULL_NAME} — Portfolio`,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    firstName: FULL_NAME.split(" ")[0],
    lastName: FULL_NAME.split(" ").slice(1).join(" "),
    username: seo.username,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    ...(seo.xHandle ? { creator: seo.xHandle, site: seo.xHandle } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  other: { "contact:email": profile.email },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} ${serif.variable} ${body.variable}`}>
      <head>
        {/* always start at the top: stop the browser restoring an old scroll position on reload */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{history.scrollRestoration='manual'}catch(e){};window.scrollTo(0,0);",
          }}
        />
      </head>
      <body>
        {/* structured data: who this is, the site, the work and the FAQ (search + AI answer engines) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        {/* without JavaScript there is nothing to lift the loader, so don't show it */}
        <noscript>
          <style>{`.loader{display:none!important}html body{overflow:auto!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
