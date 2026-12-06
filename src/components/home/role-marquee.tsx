"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { highlights, topics } from "@/lib/site-content";

// Drawn from the supplied LinkedIn experience and honours.
const roles = [
  "United Nations Sustainability Honorary Advisor",
  "TEDx speaker",
  "Founder, TeamViser Co.",
  "Strategic mentor, Go Negosyo",
  "Chief Growth Partner, The Green Earth Group",
  "Nestlé Brand Messaging Champion",
];

function Track({ items, className }: { items: string[]; className: string }) {
  // Two identical halves so a -50% shift loops seamlessly.
  return (
    <div className={`marquee-band ${className}`} aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div className="marquee-half" key={half}>
            {items.map((item, index) => (
              <span className="marquee-item" key={index}>
                {item}
                <span className="marquee-star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Two crossed tapes that loop endlessly and speed up (and lean) with scroll velocity. */
export function RoleMarquee() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const [first, second] = gsap.utils.toArray<HTMLElement>(".marquee-track", rootRef.current);
        const forward = gsap.fromTo(first, { xPercent: 0 }, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
        const backward = gsap.fromTo(second, { xPercent: -50 }, { xPercent: 0, duration: 32, ease: "none", repeat: -1 });
        // Head-room so a negative time scale (scrolling up) can run backwards indefinitely.
        forward.totalTime(forward.duration() * 500);
        backward.totalTime(backward.duration() * 500);

        let direction = 1;
        let target = 1;
        const skew = gsap.quickSetter([first, second], "skewX", "deg");
        ScrollTrigger.create({
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            direction = self.direction;
            target = direction * (1 + Math.min(Math.abs(self.getVelocity()) / 220, 7));
          },
        });
        const tick = () => {
          const current = forward.timeScale();
          const next = current + (target - current) * 0.1;
          forward.timeScale(next);
          backward.timeScale(next);
          skew(gsap.utils.clamp(-9, 9, (next - direction) * -1.4));
          target += (direction - target) * 0.04;
        };
        gsap.ticker.add(tick);
        return () => gsap.ticker.remove(tick);
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className="marquee" aria-label="Roles and focus areas">
      <ul className="sr-only">
        {highlights.map((item) => (
          <li key={item.label}>{item.label}: {item.detail}</li>
        ))}
      </ul>
      <Track items={roles} className="marquee-band-primary" />
      {/* Repeated so each half is wider than the viewport. */}
      <Track items={[0, 1, 2].flatMap(() => topics.map((topic) => topic.label))} className="marquee-band-secondary" />
    </section>
  );
}
