import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { BASE_PATH, SITE_ORIGIN } from "@/lib/site-config";
import { themeInitScript } from "@/lib/theme";

import "./globals.css";

const oswald = localFont({
  src: [{ path: "../fonts/oswald-latin-wght-normal.woff2", style: "normal", weight: "200 700" }],
  variable: "--font-oswald",
  display: "swap",
  fallback: ["Arial Narrow", "Helvetica Neue", "sans-serif"],
});

const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display-latin-wght-normal.woff2", style: "normal", weight: "400 900" },
    { path: "../fonts/playfair-display-latin-wght-italic.woff2", style: "italic", weight: "400 900" },
  ],
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const manrope = localFont({
  src: [{ path: "../fonts/manrope-latin-wght-normal.woff2", style: "normal", weight: "200 800" }],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});

const title = "Nápole Pizzaria Torres | Rodízio com mais de 60 sabores (prévia)";
const description =
  "Prévia não oficial do site da Nápole Pizzaria em Torres: rodízio de pizza com mais de 60 sabores, combos de delivery, música ao vivo aos sábados e como chegar.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title,
  description,
  // Demo: keep it out of search engines (also sent as X-Robots-Tag on Vercel).
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pt_BR",
    images: [{ url: `${BASE_PATH}/og.jpg`, width: 1200, height: 630, alt: "Pizza de calabresa da Nápole sendo cortada" }],
  },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: `${BASE_PATH}/icon.svg` },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#b3141c" },
    { media: "(prefers-color-scheme: dark)", color: "#16110e" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script sets data-theme before React loads.
    <html
      lang="pt-BR"
      className={`${oswald.variable} ${playfair.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Our own static string (lib/theme.ts), no user input. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
