"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

// Frames come from scripts/extract-film-frames.mjs (an AI-made clip with no people): keep FRAMES in step with it.
const FRAMES = 90;

/**
 * Embers part to reveal a farm-to-table scene: the panel pins and the scroll scrubs through the film's frames.
 * Frames load only after the page's load event, so they never compete with the hero portrait (the LCP image);
 * phones get smaller, portrait-cropped frames. Under reduced motion CSS shows one still and no frame loads.
 */
export function FarmFilm() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current!;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const canvas = root.querySelector("canvas")!;
        const context = canvas.getContext("2d")!;
        const size = window.matchMedia("(max-width: 720px)").matches ? "phone" : "desktop";
        const frames: HTMLImageElement[] = [];
        const playhead = { frame: 0 };
        let drawn = -1;

        // The nearest frame that has arrived, at or before the wanted one, so a fast scroll never blanks.
        // The canvas takes the frame's own size and CSS object-fit covers the panel.
        const draw = () => {
          for (let index = Math.round(playhead.frame); index >= 0; index--) {
            const image = frames[index];
            if (!image?.complete || !image.naturalWidth) continue;
            if (index === drawn) return;
            if (canvas.width !== image.naturalWidth) {
              canvas.width = image.naturalWidth;
              canvas.height = image.naturalHeight;
            }
            context.drawImage(image, 0, 0);
            drawn = index;
            return;
          }
        };

        const load = () => {
          for (let index = 0; index < FRAMES; index++) {
            const image = new window.Image();
            image.onload = draw;
            image.src = `/film/${size}/${String(index).padStart(3, "0")}.webp`;
            frames.push(image);
          }
        };
        if (document.readyState === "complete") load();
        else window.addEventListener("load", load, { once: true });

        gsap
          .timeline({
            scrollTrigger: { trigger: root, pin: ".film-pin", start: "top top", end: "+=200%", scrub: 0.5, anticipatePin: 1 },
          })
          .to(playhead, { frame: FRAMES - 1, snap: "frame", ease: "none", duration: 1, onUpdate: draw })
          .to({}, { duration: 0.2 }); // the last sixth of the pin holds the final scene before the page moves on

        return () => window.removeEventListener("load", load);
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="film" aria-hidden="true">
      <div className="film-pin">
        <canvas className="film-canvas" />
        <Image className="film-still" src="/film/still.jpg" alt="" fill sizes="100vw" />
      </div>
    </div>
  );
}
