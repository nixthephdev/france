"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
// Phones: the address bar showing and hiding resizes the viewport; don't re-measure pins for that (no jumps).
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, useGSAP };

/** Every scripted animation is gated on this query. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export const EASE_OUT = "expo.out";
