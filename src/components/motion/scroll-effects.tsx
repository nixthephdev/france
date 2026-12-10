"use client";

import { usePathname } from "next/navigation";
import { gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP, EASE_OUT } from "@/lib/gsap";

/**
 * Declarative scroll animation for server-rendered markup. Re-scans on every route:
 *   data-split            heading lines rise out of a mask ("chars" for letters)
 *   data-reveal           fades up; data-reveal="stagger" staggers its children
 *   data-scrub-words      words brighten as the block scrolls through the viewport
 *   data-parallax="12"    drifts by ±n% while in view (wrap images in an overflow-hidden frame)
 *   data-clip             image frame wipes open from the bottom
 *   data-count            a whole number counts up from zero when it enters view
 */
export function ScrollEffects() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const all = <T extends HTMLElement>(selector: string) => gsap.utils.toArray<T>(selector);

        all("[data-split]").forEach((element) => {
          const chars = element.dataset.split === "chars";
          SplitText.create(element, {
            type: chars ? "chars,lines" : "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(chars ? self.chars : self.lines, {
                yPercent: 110,
                duration: chars ? 1.2 : 1.1,
                ease: EASE_OUT,
                stagger: chars ? 0.04 : 0.09,
                scrollTrigger: { trigger: element, start: "top 88%", once: true },
              }),
          });
        });

        all("[data-reveal]").forEach((element) => {
          const targets = element.dataset.reveal === "stagger" ? element.children : element;
          gsap.from(targets, {
            y: 48,
            autoAlpha: 0,
            duration: 1.1,
            ease: EASE_OUT,
            stagger: 0.12,
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });

        all("[data-scrub-words]").forEach((element) => {
          const split = SplitText.create(element, { type: "words" });
          const timeline = gsap.timeline({
            scrollTrigger: { trigger: element, start: "top 82%", end: "bottom 50%", scrub: 0.6 },
          });
          timeline.fromTo(split.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: "none" });
          element.querySelectorAll("[data-pill]").forEach((pill) => {
            timeline.from(pill, { scale: 0, rotate: -12, ease: "back.out(2)", duration: 0.6 }, "<-0.4");
          });
        });

        all("[data-parallax]").forEach((element) => {
          const amount = Number(element.dataset.parallax) || 10;
          gsap.fromTo(
            element,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: "none",
              scrollTrigger: { trigger: element.parentElement ?? element, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        all("[data-clip]").forEach((element) => {
          const media = element.querySelector("img, video");
          const timeline = gsap.timeline({ scrollTrigger: { trigger: element, start: "top 85%", once: true } });
          timeline.from(element, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" });
          if (media) timeline.from(media, { scale: 1.35, duration: 1.8, ease: EASE_OUT }, 0);
        });

        all("[data-count]").forEach((element) => {
          gsap.from(element, {
            textContent: 0,
            snap: { textContent: 1 },
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          });
        });
      });

      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
