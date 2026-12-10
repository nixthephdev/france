"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import franceNegosyo from "../../../public/images/france-go-negosyo.jpg";
import franceNestle from "../../../public/images/france-nestle-office.jpg";
import franceTedx from "../../../public/images/france-tedx-poster.jpg";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

type Chapter = {
  year: string;
  dates: string;
  title: string;
  text: string;
  tone: "canvas" | "sky" | "gold" | "ink";
  // A photo only where one truly comes from that chapter; earlier chapters use her words or results instead.
  photo?: { src: StaticImageData; alt: string; caption: string; position?: string; watch?: string };
  feature?: { kind: "quote"; text: string; cite: string } | { kind: "stat"; value: string; label: string; note: string };
};

// Dates and roles from the supplied LinkedIn Experience, Education and Honours screenshots.
const chapters: Chapter[] = [
  {
    year: "2007",
    dates: "2007 – 2011",
    title: "Registered nurse",
    text: "France began in healthcare, earning her degree in Registered Nursing at Universidad de Santa Isabel.",
    tone: "canvas",
    feature: { kind: "quote", text: "I once dreamed of healing through medicine.", cite: "France, in her own words" },
  },
  {
    year: "2012",
    dates: "2012 – 2017",
    title: "Healthcare sales",
    text: "Sales and key accounts at AstraZeneca, then Pfizer, across primary care, hospital and national accounts.",
    tone: "sky",
    feature: { kind: "stat", value: "231%", label: "territory sales growth in a year at Pfizer", note: "Asia Pacific Brand Messaging Champion, 2017" },
  },
  {
    year: "2018",
    dates: "2018 – 2023",
    title: "Nutrition at Nestlé",
    text: "Regional Account Lead, opening new accounts across Bicol, named Brand Messaging Champion in 2022 and 2023, and hosting company events for more than 1,000 people.",
    tone: "gold",
    photo: { src: franceNestle, alt: "France smiling beside a reception desk carved with the Nestlé logo, wearing a Nestlé lanyard", caption: "At Nestlé’s office.", position: "88% 30%" },
  },
  {
    year: "2024",
    dates: "Since 2024",
    title: "Founder and mentor",
    text: "Founded TeamViser Co., became Chief Growth Partner at The Green Earth Group and a Strategic Mentor with Go Negosyo.",
    tone: "canvas",
    photo: { src: franceNegosyo, alt: "France seated in front of a Go Negosyo display", caption: "A moment at Go Negosyo.", position: "4% 70%" },
  },
  {
    year: "2025",
    dates: "Since 2025",
    title: "Global goals",
    text: "United Nations Sustainability Honorary Advisor and TEDx speaker, focused on health, responsible consumption and climate action.",
    tone: "ink",
    photo: { src: franceTedx, alt: "France speaking on the TEDxRizalStreetYouth stage", caption: "On the TEDxRizalStreetYouth stage, 2025.", position: "50% 45%", watch: "#reels-tedx" },
  },
];

/** On wide screens the section pins and its chapters scroll sideways; elsewhere they stack. */
export function CareerJourney() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current!;
      const mm = gsap.matchMedia();

      // Every screen size: scrolling the page slides the chapters sideways (phones too, at the user's request).
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const track = root.querySelector<HTMLElement>(".journey-track")!;
        const distance = () => track.scrollWidth - window.innerWidth;
        root.dataset.pinned = "true";

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".journey-pin",
            pin: true,
            start: "top top",
            end: () => "+=" + distance(),
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.fromTo(".journey-progress-bar", { scaleX: 0 }, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ".journey-pin", start: "top top", end: () => "+=" + distance(), scrub: true },
        });

        gsap.utils.toArray<HTMLElement>(".journey-year", root).forEach((year) => {
          gsap.fromTo(year, { xPercent: 25 }, {
            xPercent: -25,
            ease: "none",
            scrollTrigger: { trigger: year.parentElement, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(".journey-photo", root).forEach((frame) => {
          gsap
            .timeline({ scrollTrigger: { trigger: frame, containerAnimation: slide, start: "left 85%" } })
            .from(frame, { clipPath: "inset(0% 0% 0% 100%)", duration: 1.3, ease: "expo.inOut" })
            .from(frame.querySelector("img"), { scale: 1.4, duration: 1.6, ease: "expo.out" }, 0);
        });

        gsap.utils.toArray<HTMLElement>(".journey-chapter-copy", root).forEach((copy) => {
          gsap.from(copy.children, {
            y: 40,
            autoAlpha: 0,
            stagger: 0.08,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: copy, containerAnimation: slide, start: "left 80%" },
          });
        });

        ScrollTrigger.refresh();
        return () => delete root.dataset.pinned;
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className="journey" aria-labelledby="journey-title">
      <div className="journey-pin">
        <div className="journey-track">
          <div className="journey-panel journey-intro">
            <p className="eyebrow">Her story, chapter by chapter</p>
            <h2 id="journey-title" data-split>From healthcare <span className="tone-muted">to the Global Goals.</span></h2>
            <p className="journey-intro-text">
              Five chapters, one thread: care for people, carried from healthcare into business and sustainability.
            </p>
            <span className="journey-hint" aria-hidden="true"><span className="hint-wide">Keep scrolling</span><span className="hint-touch">Swipe</span><ArrowRight size={18} /></span>
          </div>

          {chapters.map((chapter, index) => (
            <article
              className={`journey-panel journey-chapter tone-${chapter.tone}${chapter.photo ? " has-photo" : ""}`}
              key={chapter.title}
            >
              <span className="journey-year" aria-hidden="true">{chapter.year}</span>
              <div className="journey-chapter-copy">
                <p className="journey-dates">
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {chapter.dates}
                </p>
                <h3>{chapter.title}</h3>
                <p className="journey-text">{chapter.text}</p>
                {chapter.feature?.kind === "quote" && (
                  <blockquote className="journey-quote">
                    <p>“{chapter.feature.text}”</p>
                    <cite>{chapter.feature.cite}</cite>
                  </blockquote>
                )}
                {chapter.feature?.kind === "stat" && (
                  <p className="journey-stat">
                    <strong>{chapter.feature.value}</strong>
                    <span>{chapter.feature.label}</span>
                    <span className="journey-stat-note">{chapter.feature.note}</span>
                  </p>
                )}
              </div>
              {chapter.photo && (
                <figure className="journey-figure">
                  <div className="journey-photo">
                    <Image
                      src={chapter.photo.src}
                      alt={chapter.photo.alt}
                      fill
                      sizes="(max-width: 900px) 90vw, 30vw"
                      style={{ objectPosition: chapter.photo.position }}
                    />
                    {chapter.photo.watch && (
                      <a className="journey-watch" href={chapter.photo.watch} data-cursor="Watch">
                        <Play size={16} aria-hidden="true" />Watch the talk
                      </a>
                    )}
                  </div>
                  <figcaption>{chapter.photo.caption}</figcaption>
                </figure>
              )}
            </article>
          ))}

          <div className="journey-panel journey-outro">
            <p>Every role, date and responsibility, in full.</p>
            <Link className="journey-outro-link" href="/about#experience" data-cursor="Open" data-magnetic="0.2">
              Her full background<ArrowUpRight size={26} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="journey-progress" aria-hidden="true">
          <span className="journey-progress-bar" />
        </div>
      </div>
    </section>
  );
}
