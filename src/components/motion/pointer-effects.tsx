"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const INTERACTIVE = "[data-cursor], a, button, summary, label, [role='button'], input, textarea, select, video";
const NATIVE = "input, textarea, select, video";

/**
 * Custom cursor (dot + trailing ring that grows and labels itself over [data-cursor])
 * and magnetic pull for [data-magnetic]. Fine pointers with motion allowed only.
 */
export function PointerEffects() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!query.matches) return;

    const root = rootRef.current!;
    const html = document.documentElement;
    html.classList.add("has-cursor");

    const dotX = gsap.quickTo(dotRef.current, "x", { duration: 0.12, ease: "power3" });
    const dotY = gsap.quickTo(dotRef.current, "y", { duration: 0.12, ease: "power3" });
    const ringX = gsap.quickTo(ringRef.current, "x", { duration: 0.55, ease: "power3" });
    const ringY = gsap.quickTo(ringRef.current, "y", { duration: 0.55, ease: "power3" });

    let magnet: HTMLElement | null = null;
    let visible = false;

    const release = (element: HTMLElement) =>
      gsap.to(element, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)", overwrite: true });

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!visible) {
        visible = true;
        root.dataset.visible = "true";
        gsap.set([dotRef.current, ringRef.current], { x: event.clientX, y: event.clientY });
      }
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);

      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (magnet && magnet !== target) release(magnet);
      magnet = target;
      if (target) {
        const box = target.getBoundingClientRect();
        const strength = Number(target.dataset.magnetic) || 0.35;
        gsap.to(target, {
          x: (event.clientX - (box.left + box.width / 2)) * strength,
          y: (event.clientY - (box.top + box.height / 2)) * strength,
          duration: 0.6,
          ease: "power3.out",
          overwrite: true,
        });
      }
    };

    const onOver = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>(INTERACTIVE);
      if (!target) {
        root.dataset.state = "default";
      } else if (target.matches(NATIVE)) {
        root.dataset.state = "hidden";
      } else if (target.dataset.cursor) {
        root.dataset.state = "label";
        labelRef.current!.textContent = target.dataset.cursor;
      } else {
        root.dataset.state = "link";
      }
    };

    const onLeave = () => {
      visible = false;
      root.dataset.visible = "false";
      if (magnet) release(magnet);
      magnet = null;
    };
    const onDown = () => (root.dataset.pressed = "true");
    const onUp = () => (root.dataset.pressed = "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div ref={rootRef} className="cursor" data-state="default" data-visible="false" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring">
        <div className="cursor-ring-shape">
          <span ref={labelRef} className="cursor-label" />
        </div>
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
