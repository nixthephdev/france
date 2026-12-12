import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { PointerEffects } from "@/components/motion/pointer-effects";
import "lenis/dist/lenis.css";
import "./globals.css";

const hanken = localFont({
  src: "../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  variable: "--font-hanken",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  // Link previews use app/opengraph-image.jpg, and each page's own title and description fill the og: and twitter:
  // tags (so no title is set below). On Vercel, Next.js supplies the deployment's address for the image link;
  // when hosting elsewhere, NEXT_PUBLIC_SITE_URL must be the live address (see .env.example).
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: {
    default: "Oh France | Olga France Blas-Obias, TEDx Speaker & Growth Strategist",
    template: "%s | Oh France",
  },
  description:
    "TEDx speaker and UN Sustainability Honorary Advisor helping businesses grow in ways that are good for people and the planet.",
  openGraph: { type: "website", siteName: "Oh France" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#f6f1ea" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior: Next turns the CSS smooth scrolling off during route changes, so pages start at the top instantly.
    <html lang="en" className={hanken.variable} data-scroll-behavior="smooth">
      <body>
        <SmoothScroll />
        <SiteHeader />
        {children}
        <SiteFooter />
        <PointerEffects />
      </body>
    </html>
  );
}
