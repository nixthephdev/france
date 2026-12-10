"use client";

import { useRef, useState } from "react";
import { gsap, markIntroDone, useGSAP } from "@/lib/gsap";

// Her brand name, as on her verified Facebook page.
const WORD = "Oh France";

/**
 * Full-screen intro shown once per page load. It covers the server-rendered page until
 * hydration, counts up while fonts load, then wipes away and signals the hero to play.
 * Without JavaScript a CSS failsafe hides it; with reduced motion it never shows.
 */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [finished, setFinished] = useState(false);

  useGSAP(
    () => {
      const root = rootRef.current!;
      const finish = () => {
        markIntroDone();
        setFinished(true);
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }

      const counter = root.querySelector<HTMLElement>(".preloader-count")!;
      const progress = { value: 0 };
      const timeline = gsap.timeline({ defaults: { ease: "expo.out" } });

      timeline
        .from(".preloader-letter", { yPercent: 120, duration: 1, stagger: 0.06 })
        .from(".preloader-meta", { autoAlpha: 0, y: 12, duration: 0.8 }, 0.2)
        .to(
          progress,
          {
            value: 100,
            duration: 1.3,
            ease: "power2.inOut",
            onUpdate: () => {
              counter.textContent = String(Math.round(progress.value)).padStart(3, "0");
            },
          },
          0,
        )
        .addPause(">", () => {
          const fonts = document.fonts?.ready ?? Promise.resolve();
          fonts.then(() => timeline.play());
        })
        .to(".preloader-letter", { yPercent: -120, duration: 0.7, stagger: 0.04, ease: "power3.in" })
        .to(".preloader-meta", { autoAlpha: 0, duration: 0.4 }, "<")
        .to(root, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" }, "-=0.25")
        .add(markIntroDone, "-=0.75")
        .add(finish);
    },
    { scope: rootRef },
  );

  if (finished) return null;

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <p className="preloader-word">
        {WORD.split("").map((letter, index) => (
          <span className="preloader-mask" key={index}>
            <span className="preloader-letter">{letter === " " ? " " : letter}</span>
          </span>
        ))}
      </p>
      <p className="preloader-meta preloader-name">Olga France Blas-Obias</p>
      <p className="preloader-meta preloader-tagline">Growing businesses, people and purpose</p>
      <p className="preloader-count">000</p>
    </div>
  );
}
