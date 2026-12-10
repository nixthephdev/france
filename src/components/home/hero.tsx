"use client";

import { useRef } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Briefcase, Play, Users } from "lucide-react";
import francePortrait from "../../../public/images/france-portrait.jpg";
// Background-removed copy of the same photo (see docs/media.md): only its top shows, above the frame.
import franceCutout from "../../../public/images/france-portrait-cutout.png";
import { RoleCycle } from "@/components/role-cycle";
import { EmberParticles } from "@/components/motion/ember-particles";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

// The bubble is 128px wide: serve the poster resized through next/image, not the full-size original.
const bubblePoster = getImageProps({ src: "/images/france-tourism-poster.jpg", alt: "", width: 256, height: 455 }).props.src;

export function HomeHero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current!;
      const mm = gsap.matchMedia();

      mm.add({ motion: MOTION_OK, fine: "(pointer: fine)", wide: "(min-width: 721px)" }, (context) => {
        const { motion, fine, wide } = context.conditions as { motion: boolean; fine: boolean; wide: boolean };
        if (!motion) return;

        // The entrance is pure CSS (globals.css, "Hero entrance") so it plays at first paint, before any script.
        // The stage loop waits for the page's load event, so it never competes with the portrait (the LCP image).
        const loop = root.querySelector<HTMLVideoElement>(".hero-bubble video");
        const playLoop = () => loop?.play().catch(() => {});
        if (document.readyState === "complete") playLoop();
        else window.addEventListener("load", playLoop, { once: true });
        const stopWaiting = () => window.removeEventListener("load", playLoop);

        // Scroll away: on wide screens the panel tips back in 3D; on phones it sinks and shrinks (lighter on the GPU).
        const away = gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
        if (wide) {
          away
            // Lean back from the bottom edge: the top recedes, so nothing swings wider than the screen
            // (a top pivot pushed the bottom edge past the viewport and flashed a horizontal scrollbar).
            .to(".hero-panel", { rotationX: 14, scale: 0.86, transformPerspective: 1800, transformOrigin: "50% 100%", ease: "none" }, 0)
            .to(".hero-inner", { autoAlpha: 0.2, ease: "none" }, 0);
        } else {
          away
            .to(".hero-panel", { scale: 0.9, yPercent: 8, transformOrigin: "50% 100%", ease: "none" }, 0)
            .to(".hero-card", { yPercent: -10, ease: "none" }, 0);
        }

        if (!fine) return () => stopWaiting();

        // Depth on mouse move: the portrait leans toward the pointer, the chips and bubble drift by their
        // data-depth (nearer things move more), and the glow follows lazily.
        const tiltY = gsap.quickTo(".hero-card-stage", "rotationY", { duration: 0.9, ease: "power3" });
        const tiltX = gsap.quickTo(".hero-card-stage", "rotationX", { duration: 0.9, ease: "power3" });
        const glowX = gsap.quickTo(".hero-glow", "xPercent", { duration: 2.2, ease: "power3" });
        const floats = gsap.utils.toArray<HTMLElement>("[data-depth]", root).map((element) => ({
          depth: Number(element.dataset.depth),
          x: gsap.quickTo(element, "x", { duration: 1.1, ease: "power3" }),
          y: gsap.quickTo(element, "y", { duration: 1.1, ease: "power3" }),
        }));
        const onMove = (event: PointerEvent) => {
          const x = event.clientX / window.innerWidth - 0.5;
          const y = event.clientY / window.innerHeight - 0.5;
          tiltY(x * 12);
          tiltX(y * -9);
          glowX(x * 10);
          for (const float of floats) {
            float.x(x * 36 * float.depth);
            float.y(y * 26 * float.depth);
          }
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
        <EmberParticles />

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
            {/* Pop-out portrait: the framed original photo, with the cut-out's top half rising above the frame. */}
            <div className="hero-card-stage">
              <figure className="hero-card-frame">
                <div className="hero-card-photo-box">
                  <Image
                    src={francePortrait}
                    alt="Olga France Blas-Obias smiling, wearing a powder-blue one-shoulder dress"
                    fill
                    sizes="(max-width: 720px) 90vw, 420px"
                    preload
                    className="hero-card-photo"
                  />
                </div>
                <figcaption className="hero-card-tag">
                  <span className="hero-card-dot" aria-hidden="true" />
                  <span translate="no">Olga France Blas-Obias</span>
                </figcaption>
              </figure>
              <div className="hero-card-pop" aria-hidden="true">
                {/* Eager: it covers the whole stage, so Chrome can pick it as the LCP image; lazy loading delayed it. */}
                <Image src={franceCutout} alt="" fill sizes="(max-width: 720px) 90vw, 420px" loading="eager" className="hero-card-photo" />
              </div>
            </div>

            <p className="hero-chip hero-chip-founder hero-float" data-depth="1.3">
              <Briefcase size={14} aria-hidden="true" />
              <span>Founder, <span translate="no">TeamViser Co.</span></span>
            </p>
            <p className="hero-chip hero-chip-mentor hero-float" data-depth="0.8">
              <Users size={14} aria-hidden="true" />
              <span>Strategic mentor, <span translate="no">Go Negosyo</span></span>
            </p>

            {/* Real stage footage: a silent, caption-free loop from her tourism talk; opens the full reel. */}
            <a className="hero-bubble hero-float" href="#reels-tourism" data-depth="1.8" data-cursor="Watch">
              <video src="/videos/france-hero-loop.mp4" poster={bubblePoster} muted loop playsInline preload="none" aria-hidden="true" />
              <span className="hero-bubble-label"><Play size={12} aria-hidden="true" />Watch her speak</span>
            </a>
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
