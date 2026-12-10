import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Preloader } from "@/components/motion/preloader";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { PointerEffects } from "@/components/motion/pointer-effects";
import { CursorTrail } from "@/components/motion/cursor-trail";
import { ScrollEffects } from "@/components/motion/scroll-effects";
import "lenis/dist/lenis.css";
import "./globals.css";

const hanken = localFont({
  src: "../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  variable: "--font-hanken",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Oh France | Olga France Blas-Obias, TEDx Speaker & Growth Strategist",
    template: "%s | Oh France",
  },
  description:
    "TEDx speaker and UN Sustainability Honorary Advisor helping businesses grow in ways that are good for people and the planet.",
};
export const viewport: Viewport = { themeColor: "#0a0807" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={hanken.variable}>
      <body>
        <Preloader />
        <SmoothScroll />
        <SiteHeader />
        {children}
        <SiteFooter />
        <CursorTrail />
        <PointerEffects />
        <Suspense fallback={null}>
          <ScrollEffects />
        </Suspense>
      </body>
    </html>
  );
}
