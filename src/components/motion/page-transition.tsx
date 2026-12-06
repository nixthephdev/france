import { ViewTransition, type ReactNode } from "react";

/** Wraps a page so route changes play the curtain wipe defined in globals.css. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
