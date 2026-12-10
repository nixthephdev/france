import { ViewTransition, type ReactNode } from "react";
import { ScrollEffects } from "@/components/motion/scroll-effects";

/** Wraps a page so route changes play the curtain wipe defined in globals.css, and runs its scroll effects. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <>
      <ViewTransition enter="page-enter" exit="page-exit" default="none">
        {children}
      </ViewTransition>
      <ScrollEffects />
    </>
  );
}
