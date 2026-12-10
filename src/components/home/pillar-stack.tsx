"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { topics } from "@/lib/site-content";

const tones = ["sky", "canvas", "ink", "gold"] as const;

/** Sticky cards that pile up; each one recedes as the next slides over it. */
export function PillarStack() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".stack-card", rootRef.current);
        cards.slice(0, -1).forEach((card, index) => {
          const next = cards[index + 1];
          gsap
            .timeline({
              scrollTrigger: {
                trigger: next,
                start: "top bottom",
                // The moment the next card reaches its own sticky offset.
                end: () => `top ${parseFloat(getComputedStyle(next).top)}px`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            })
            .to(card.querySelector(".stack-card-inner"), { scale: 0.9, ease: "none" }, 0)
            .to(card.querySelector(".stack-card-shade"), { opacity: 0.45, ease: "none" }, 0);
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className="stack-section shell" aria-labelledby="pillars-title">
      <div className="stack-heading">
        <p className="eyebrow" data-reveal>What she stands for</p>
        <h2 id="pillars-title" data-split>Four ideas <span className="tone-muted">she brings into every room.</span></h2>
        <p data-reveal>Everything she builds, advises and writes about comes back to these. Choose one to read her thinking.</p>
      </div>
      <ol className="stack-list">
        {topics.map((topic, index) => (
          <li className="stack-card" key={topic.slug} style={{ "--index": index } as React.CSSProperties}>
            <Link className={`stack-card-inner tone-${tones[index % tones.length]}`} href={"/insights?topic=" + topic.slug} data-cursor="Explore">
              <span className="stack-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className="stack-body">
                <h3>{topic.label}</h3>
                <p className="stack-description">{topic.description}</p>
                <span className="stack-link">Explore insights<ArrowUpRight size={20} aria-hidden="true" /></span>
              </div>
              <span className="stack-card-shade" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
