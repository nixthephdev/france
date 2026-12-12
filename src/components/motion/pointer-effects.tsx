"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Magnetic pull: [data-magnetic] buttons lean toward the mouse and spring back when it leaves.
 * Fine pointers with motion allowed only. (The custom cursor that once lived here was removed on 12 December 2026.)
 */
export function PointerEffects() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    let magnet: HTMLElement | null = null;

    const release = (element: HTMLElement) =>
      gsap.to(element, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)", overwrite: true });

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (magnet && magnet !== target) release(magnet);
      magnet = target;
      if (!target) return;
      const box = target.getBoundingClientRect();
      const strength = Number(target.dataset.magnetic) || 0.35;
      gsap.to(target, {
        x: (event.clientX - (box.left + box.width / 2)) * strength,
        y: (event.clientY - (box.top + box.height / 2)) * strength,
        duration: 0.6,
        ease: "power3.out",
        overwrite: true,
      });
    };

    const onLeave = () => {
      if (magnet) release(magnet);
      magnet = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
