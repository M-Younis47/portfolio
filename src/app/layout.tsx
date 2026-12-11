import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE } from "@/lib/site";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "./globals.css";

// Bricolage Grotesque for headings, Instrument Serif italic for a word or two in them, Geist for text and Geist Mono
// for small labels. Self-hosted (src/app/fonts/, all SIL Open Font License, from the @fontsource packages): builds
// don't need Google Fonts, and visitors' browsers never contact Google.
const display = localFont({
  src: "./fonts/bricolage-grotesque-latin-standard.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});
const serif = localFont({
  src: "./fonts/instrument-serif-latin-400-italic.woff2",
  variable: "--font-instrument",
  weight: "400",
  style: "italic",
  display: "swap",
});
const body = localFont({
  src: "./fonts/geist-latin-wght.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});
const mono = localFont({
  src: "./fonts/geist-mono-latin-wght.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: ${SITE.role}`, template: `%s, ${SITE.name}` },
  description: SITE.description,
  openGraph: { type: "website", siteName: SITE.name, title: `${SITE.name}: ${SITE.role}`, description: SITE.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#1a1917",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${body.variable} ${mono.variable}`}>
      {/* Browser extensions (ColorZilla, Grammarly) add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
