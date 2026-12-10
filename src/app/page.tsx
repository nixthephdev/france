import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
// Face-first crops of supplied photos, sized for the inline pills (see docs/media.md).
import pillMentor from "../../public/images/france-pill-mentor.jpg";
import pillPlanet from "../../public/images/france-pill-planet.jpg";
import franceAvatar from "../../public/images/france-avatar.jpg";
import { HomeHero } from "@/components/home/hero";
import { RoleMarquee } from "@/components/home/role-marquee";
import { CareerJourney } from "@/components/home/career-journey";
import { PillarStack } from "@/components/home/pillar-stack";
import { PageTransition } from "@/components/motion/page-transition";
import { ReelGallery } from "@/components/reel-gallery";
import { articles, contactEmail } from "@/lib/site-content";
import { experience } from "@/lib/experience";

// Facts only: roles and organisations are counted from the supplied LinkedIn data, so they stay in step.
const stats = [
  { value: experience.flatMap((organisation) => organisation.roles).length, label: "roles across healthcare, business and sustainability" },
  { value: experience.length, label: "organisations, from Pfizer and Nestlé to the United Nations" },
  { value: 3, label: "Global Goals she champions: health, consumption, climate" },
  { value: 3, suffix: "×", label: "Brand Messaging Champion: Pfizer Asia Pacific, then Nestlé twice" },
];

// One door per visitor type, so each finds their next step without reading everything.
const doors = [
  {
    audience: "For event organisers",
    title: "Invite France to speak",
    text: "Talks and panel conversations that connect the Global Goals to everyday choices about food, health and business. TEDxRizalStreetYouth speaker and host of Nestlé events for 1,000+ people.",
    cta: "Plan your invitation",
    href: "/speaking#invite",
    featured: true,
  },
  {
    audience: "For founders & MSMEs",
    title: "Grow with a mentor",
    text: "Vision-to-Action Mentorship™ through TeamViser Co.: a business health pre-assessment, an actionable roadmap and hands-on progress reviews, backed by her work mentoring MSMEs with Go Negosyo.",
    cta: "Start a conversation",
    href: "/contact",
  },
  {
    audience: "For organisations & partners",
    title: "Collaborate for impact",
    text: "Programmes, partnerships and community initiatives for good health, responsible consumption and climate action.",
    cta: "See her projects",
    href: "/projects",
  },
];

// Each pill sits beside the word it proves: mentoring at Go Negosyo, the planet at her Green Earth talk.
function Pill({ src, position = "50% 50%" }: { src: typeof pillMentor; position?: string }) {
  return (
    <span className="manifesto-pill" data-pill>
      <Image src={src} alt="" fill sizes="160px" style={{ objectPosition: position }} />
    </span>
  );
}

export default function Home() {
  return (
    <PageTransition>
      <main id="main-content" className="home">
        <HomeHero />
        <RoleMarquee />

        <section className="manifesto shell" aria-label="About France">
          <p className="manifesto-text" data-scrub-words>
            France began as a registered nurse. Today she founds, mentors <Pill src={pillMentor} position="30% 50%" /> and
            advises, helping businesses grow in ways that are good for people and the planet. <Pill src={pillPlanet} />
          </p>
          <ul className="proof-stats" data-reveal="stagger" aria-label="France at a glance">
            {stats.map((stat) => (
              <li key={stat.label}>
                <strong>
                  <span data-count>{stat.value}</span>
                  {stat.suffix}
                </strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
          <div className="manifesto-links" data-reveal="stagger">
            <Link className="text-link" href="/about">Meet France<ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link className="text-link" href="/speaking">Speaking & mentorship<ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </section>

        {/* Story and track record first, then the ask: trust before the offer. */}
        <CareerJourney />

        <section className="doors shell" aria-labelledby="doors-title">
          <div className="doors-heading">
            <div>
              <p className="eyebrow" data-reveal>Work with France</p>
              <h2 id="doors-title" data-split>Three ways <span className="tone-muted">to work together.</span></h2>
            </div>
            <p data-reveal>Choose the one that fits you. Each begins with one simple step.</p>
          </div>
          <ul className="door-grid" data-reveal="stagger">
            {doors.map((door) => (
              <li key={door.title}>
                <Link className={door.featured ? "door door-featured" : "door"} href={door.href} data-cursor="Go">
                  <span className="door-for">{door.audience}</span>
                  <h3>{door.title}</h3>
                  <p>{door.text}</p>
                  <span className="door-cta">{door.cta}<ArrowUpRight size={20} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Four stage clips for organisers, strongest first; Speaking shows every reel. */}
        <ReelGallery only={["tedx", "tourism", "learn2lead", "panel"]} />
        <PillarStack />

        <section className="journal shell" id="journal" aria-labelledby="insights-title">
          <div className="journal-heading">
            <div>
              <p className="eyebrow" data-reveal>The journal</p>
              <h2 id="insights-title" data-split>Practical ideas on growth <span className="tone-muted">that does good.</span></h2>
            </div>
            <Link className="text-link" href="/insights" data-reveal>View all insights<ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <p className="journal-disclosure">Editorial previews · Sample writing pending France’s own articles.</p>
          <ol className="journal-list" data-reveal="stagger">
            {articles.map((article, index) => (
              <li key={article.slug}>
                <Link className="journal-row" href={"/insights/" + article.slug} data-cursor="Read">
                  <span className="journal-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span className="journal-category">{article.category}</span>
                  <div className="journal-copy">
                    <h3>{article.title}</h3>
                    <p>{article.summary}</p>
                  </div>
                  <ArrowUpRight className="journal-arrow" size={34} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className="invite" aria-labelledby="invite-title">
          <div className="shell invite-inner">
            <p className="eyebrow" data-reveal>Speaking · Mentorship · Collaboration</p>
            <h2 id="invite-title" className="invite-title" data-split="chars">Let’s talk.</h2>
            <p className="invite-lede" data-reveal>Tell France what you’re planning. One email is all it takes to begin.</p>
            <div className="contact-person invite-person" data-reveal>
              <span className="contact-avatar"><Image src={franceAvatar} alt="" fill sizes="64px" /></span>
              <span><strong translate="no">Olga France Blas-Obias</strong><span>Speaker, advisor and mentor</span></span>
            </div>
            <div className="invite-actions">
              <Link className="invite-button" href="/contact" data-magnetic="0.4" data-cursor="Say hello">
                <span>Say hello</span>
                <ArrowUpRight size={28} aria-hidden="true" />
              </Link>
              <a className="invite-email" href={`mailto:${contactEmail}`} data-reveal>{contactEmail}</a>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
