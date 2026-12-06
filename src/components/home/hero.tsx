"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import franceCutout from "../../../public/images/france-portrait-cutout.png";
import { RoleCycle } from "@/components/role-cycle";
import { gsap, MOTION_OK, SplitText, useGSAP, whenIntroDone } from "@/lib/gsap";

const WORD = "France";

export function HomeHero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current!;
      const mm = gsap.matchMedia();

      mm.add({ motion: MOTION_OK, fine: "(pointer: fine)", wide: "(min-width: 721px)" }, (context) => {
        const { motion, fine, wide } = context.conditions as { motion: boolean; fine: boolean; wide: boolean };
        if (!motion) return;

        // Intro: letters rise, portrait lifts in, headline lines unmask.
        const title = SplitText.create(".hero-title", { type: "lines", mask: "lines" });
        const intro = gsap.timeline({
          paused: true,
          defaults: { ease: "expo.out" },
          onComplete: () => title.revert(),
        });
        intro
          .from(".hero-letter", { yPercent: 118, duration: 1.5, stagger: 0.07 })
          .from(".hero-portrait", { yPercent: 22, autoAlpha: 0, duration: 1.8 }, 0.1)
          .from(title.lines, { yPercent: 105, duration: 1.2, stagger: 0.1 }, 0.55)
          .from(".hero-fade", { y: 26, autoAlpha: 0, duration: 1.1, stagger: 0.09 }, 0.75)
          .from(".hero-badge", { scale: 0, rotate: -90, duration: 1.4, ease: "back.out(1.6)" }, 0.9);
        const stopWaiting = whenIntroDone(() => intro.play());

        // Scroll away (full-height layout only; on phones the copy sits below the fold):
        // the name sinks fastest, the portrait lags (its cut-off bottom edge stays hidden), the copy drifts off.
        if (wide) {
          gsap
            .timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } })
            .to(".hero-word", { yPercent: 38, ease: "none" }, 0)
            .to(".hero-portrait-scroll", { yPercent: 12, ease: "none" }, 0)
            .to(".hero-foot", { y: -120, autoAlpha: 0, ease: "none" }, 0);
        }

        if (!fine) return () => stopWaiting();

        // Depth on mouse move: name and portrait drift in opposite directions.
        const wordX = gsap.quickTo(".hero-word-drift", "x", { duration: 1.4, ease: "power3" });
        const wordY = gsap.quickTo(".hero-word-drift", "y", { duration: 1.4, ease: "power3" });
        const portraitX = gsap.quickTo(".hero-portrait-drift", "x", { duration: 1.1, ease: "power3" });
        const portraitY = gsap.quickTo(".hero-portrait-drift", "y", { duration: 1.1, ease: "power3" });
        const onMove = (event: PointerEvent) => {
          const x = event.clientX / window.innerWidth - 0.5;
          const y = event.clientY / window.innerHeight - 0.5;
          wordX(x * -42);
          wordY(y * -18);
          portraitX(x * 26);
          portraitY(y * 12);
        };
        root.addEventListener("pointermove", onMove);
        return () => {
          stopWaiting();
          root.removeEventListener("pointermove", onMove);
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className="hero" aria-labelledby="hero-title">
      <div className="hero-word" aria-hidden="true">
        <div className="hero-word-drift">
          {WORD.split("").map((letter, index) => (
            <span className="hero-letter-mask" key={index}>
              <span className="hero-letter">{letter}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="hero-portrait">
        <div className="hero-portrait-scroll">
          <div className="hero-portrait-drift">
            <Image
              src={franceCutout}
              alt="Olga France Blas-Obias"
              fill
              sizes="(max-width: 720px) 100vw, 60vw"
              preload
              className="hero-cutout"
            />
          </div>
        </div>
      </div>

      <div className="hero-badge" aria-hidden="true">
        <svg className="hero-badge-ring" viewBox="0 0 120 120">
          <defs>
            <path id="hero-badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
          </defs>
          <text>
            <textPath href="#hero-badge-circle">Scroll to explore · Scroll to explore · </textPath>
          </text>
        </svg>
        <ArrowRight className="hero-badge-arrow" size={22} />
      </div>

      <div className="hero-foot">
        <div className="shell hero-foot-inner">
          <div className="hero-copy">
            <p className="hero-kicker hero-fade">
              <span translate="no">Olga France Blas-Obias</span>
              <span className="hero-kicker-divider" aria-hidden="true" />
              <RoleCycle roles={["Entrepreneur", "Strategic mentor", "TEDx speaker", "Sustainability advisor"]} />
            </p>
            <h1 id="hero-title" className="hero-title">Growing businesses, people and purpose.</h1>
            <div className="hero-actions hero-fade">
              <Link className="reading-button" href="/insights" data-magnetic="0.3">
                Read insights<ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link className="hero-about-link" href="/about">
                Meet France<ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
