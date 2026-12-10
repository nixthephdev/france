"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import francePortrait from "../../../public/images/france-portrait.jpg";
import { RoleCycle } from "@/components/role-cycle";
import { gsap, MOTION_OK, SplitText, useGSAP, whenIntroDone } from "@/lib/gsap";

export function HomeHero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current!;
      const mm = gsap.matchMedia();

      mm.add({ motion: MOTION_OK, fine: "(pointer: fine)", wide: "(min-width: 721px)" }, (context) => {
        const { motion, fine, wide } = context.conditions as { motion: boolean; fine: boolean; wide: boolean };
        if (!motion) return;

        // Intro: the glow swells, headline lines unmask, the portrait card rises into place.
        const title = SplitText.create(".hero-title", { type: "lines", mask: "lines" });
        const intro = gsap.timeline({
          paused: true,
          defaults: { ease: "expo.out" },
          onComplete: () => title.revert(),
        });
        intro
          .from(".hero-glow", { scale: 0.55, autoAlpha: 0, duration: 2.4 })
          .from(title.lines, { yPercent: 105, duration: 1.2, stagger: 0.1 }, 0.2)
          .from(".hero-card", { y: 90, rotation: 5, autoAlpha: 0, duration: 1.6 }, 0.3)
          .from(".hero-fade", { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.5);
        const stopWaiting = whenIntroDone(() => intro.play());

        // Scroll away: on wide screens the panel tips back in 3D; on phones it sinks and shrinks (lighter on the GPU).
        const away = gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
        if (wide) {
          away
            .to(".hero-panel", { rotationX: 18, rotation: -3, scale: 0.82, yPercent: 6, transformPerspective: 1600, transformOrigin: "50% 0%", ease: "none" }, 0)
            .to(".hero-inner", { autoAlpha: 0.15, ease: "none" }, 0);
        } else {
          away
            .to(".hero-panel", { scale: 0.9, yPercent: 8, transformOrigin: "50% 100%", ease: "none" }, 0)
            .to(".hero-card", { yPercent: -10, ease: "none" }, 0);
        }

        if (!fine) return () => stopWaiting();

        // The portrait card leans toward the pointer; the glow follows lazily.
        const tiltY = gsap.quickTo(".hero-card-tilt", "rotationY", { duration: 0.9, ease: "power3" });
        const tiltX = gsap.quickTo(".hero-card-tilt", "rotationX", { duration: 0.9, ease: "power3" });
        const glowX = gsap.quickTo(".hero-glow", "xPercent", { duration: 2.2, ease: "power3" });
        const onMove = (event: PointerEvent) => {
          const x = event.clientX / window.innerWidth - 0.5;
          const y = event.clientY / window.innerHeight - 0.5;
          tiltY(x * 12);
          tiltX(y * -9);
          glowX(x * 10);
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
      <div className="hero-panel">
        <div className="hero-glow" aria-hidden="true" />

        <div className="hero-inner shell">
          <div className="hero-copy">
            <p className="hero-kicker hero-fade">
              <span translate="no">Olga France Blas-Obias</span>
              <span className="hero-kicker-divider" aria-hidden="true" />
              <RoleCycle roles={["Entrepreneur", "Strategic mentor", "TEDx speaker", "Sustainability advisor"]} />
            </p>
            {/* Messaging: a four-word promise, then who it is for, then proof beside the decision. See docs/messaging-strategy.md. */}
            <h1 id="hero-title" className="hero-title">
              Growth that <span className="tone-muted">does good.</span>
            </h1>
            <p className="hero-lede hero-fade">
              France helps founders, organisations and audiences grow in ways that are good for business, for people
              and for the planet.
            </p>
            <div className="hero-actions hero-fade">
              <Link className="reading-button" href="/insights" data-magnetic="0.3">
                Read her insights<ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link className="ghost-button" href="/speaking#invite">
                Invite France to speak<ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <ul className="hero-proof hero-fade" aria-label="Credentials">
              <li>TEDx speaker</li>
              <li>United Nations Sustainability Honorary Advisor</li>
              <li>3× Brand Messaging Champion</li>
            </ul>
          </div>

          <div className="hero-card">
            <figure className="hero-card-tilt">
              <Image
                src={francePortrait}
                alt="Olga France Blas-Obias smiling, wearing a powder-blue one-shoulder dress"
                fill
                sizes="(max-width: 720px) 90vw, 420px"
                preload
                className="hero-card-photo"
              />
              <figcaption className="hero-card-tag">
                <span className="hero-card-dot" aria-hidden="true" />
                <span translate="no">Olga France Blas-Obias</span>
                <span className="hero-card-role">TEDx &amp; UN SDG speaker</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="hero-foot shell hero-fade">
          <p>Entrepreneurship · Strategy · Sustainability · Mentorship</p>
          <p className="hero-scroll">
            Scroll to explore<ArrowDown size={16} aria-hidden="true" />
          </p>
        </div>
      </div>
    </section>
  );
}
