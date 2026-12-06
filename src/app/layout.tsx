import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Preloader } from "@/components/motion/preloader";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { PointerEffects } from "@/components/motion/pointer-effects";
import { ScrollEffects } from "@/components/motion/scroll-effects";
import "lenis/dist/lenis.css";
import "./globals.css";

const hanken = localFont({
  src: "../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  variable: "--font-hanken",
  weight: "100 900",
  display: "swap",
});

const baskervville = localFont({
  src: "../../node_modules/@fontsource/baskervville/files/baskervville-latin-400-normal.woff2",
  variable: "--font-baskervville",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "France | Insights on Business, People and Purpose",
    template: "%s | France",
  },
  description:
    "Explore perspectives on entrepreneurship, business strategy, sustainability, and mentorship from Olga France Blas-Obias.",
};
export const viewport: Viewport = { themeColor: "#fbf9f5" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${hanken.variable} ${baskervville.variable}`}>
      <body>
        <Preloader />
        <SmoothScroll />
        <SiteHeader />
        {children}
        <SiteFooter />
        <PointerEffects />
        <Suspense fallback={null}>
          <ScrollEffects />
        </Suspense>
      </body>
    </html>
  );
}
