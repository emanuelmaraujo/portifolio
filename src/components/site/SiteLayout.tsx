import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { copy, siteUrl, type Locale } from "./content";
import "./site.css";
import "./experience.css";
import "./depth/depth.css";
import "./reading.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "optional" });
// "optional" never swaps a font in after the first paint. With "swap", the nav (mono) and the headline (sans) reflowed
// when the files arrived, the page's only layout shift (0.075). The fonts are preloaded, so they are normally in time.
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "optional" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-serif", display: "optional" });

/** `viewport-fit=cover` lets the layout use the safe-area insets on phones with a notch or a home indicator. */
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#08090b", colorScheme: "dark" };

export function siteMetadata(locale: Locale): Metadata {
  const english = locale === "en";
  const url = english ? `${siteUrl}/portifolio` : `${siteUrl}/portifolio/pt`;
  const { title, description } = copy[locale].meta;
  const image = { url: `${siteUrl}/og.png`, width: 1200, height: 630, alt: "Emanuel Araújo" };
  return {
    title, description,
    icons: { icon: `${siteUrl}/identity/favicon.svg`, apple: `${siteUrl}/apple-icon.png` },
    alternates: { canonical: url, languages: { en: `${siteUrl}/portifolio`, "pt-BR": `${siteUrl}/portifolio/pt`, "x-default": `${siteUrl}/portifolio` } },
    openGraph: { title, description, url, locale: english ? "en_US" : "pt_BR", alternateLocale: english ? "pt_BR" : "en_US", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default function SiteLayout({ children, locale, variant }: { children: ReactNode; locale: Locale; variant?: "radar" }) {
  return (
    <html lang={locale} suppressHydrationWarning className={`site ${sans.variable} ${mono.variable} ${serif.variable}${variant === "radar" ? " radar-document" : ""}`}>
      <body>
        {/* Marks the document as scripted before first paint, so reveal states never flash for no-JS readers. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {variant === "radar" && <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('radar-theme')==='white')document.documentElement.dataset.radarTheme='white'}catch{}" }} />}
        {children}
      </body>
    </html>
  );
}
