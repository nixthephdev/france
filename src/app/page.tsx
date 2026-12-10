import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import franceNegosyo from "../../public/images/france-go-negosyo.jpg";
import franceSummit from "../../public/images/france-asean-summit.jpg";
import { HomeHero } from "@/components/home/hero";
import { RoleMarquee } from "@/components/home/role-marquee";
import { CareerJourney } from "@/components/home/career-journey";
import { PillarStack } from "@/components/home/pillar-stack";
import { PageTransition } from "@/components/motion/page-transition";
import { ReelGallery } from "@/components/reel-gallery";
import { articles, contactEmail } from "@/lib/site-content";

function Pill({ src, position }: { src: typeof franceNegosyo; position: string }) {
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
            France began as a registered nurse. Today she founds, mentors <Pill src={franceNegosyo} position="0% 60%" /> and
            advises, helping businesses grow in ways that are good for people <Pill src={franceSummit} position="50% 38%" /> and
            the planet.
          </p>
          <div className="manifesto-links" data-reveal="stagger">
            <Link className="text-link" href="/about">Meet France<ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link className="text-link" href="/speaking">Speaking & mentorship<ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </section>

        <CareerJourney />
        <PillarStack />

        <section className="journal shell" id="journal" aria-labelledby="insights-title">
          <div className="journal-heading">
            <div>
              <p className="eyebrow" data-reveal>The journal</p>
              <h2 id="insights-title" data-split>Ideas on the way we build, <span className="tone-muted">lead and grow.</span></h2>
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

        <ReelGallery />

        <section className="invite" aria-labelledby="invite-title">
          <div className="shell invite-inner">
            <p className="eyebrow" data-reveal>An idea, a speaking invitation, a collaboration</p>
            <h2 id="invite-title" className="invite-title" data-split="chars">Let’s talk.</h2>
            <div className="invite-actions">
              <Link className="invite-button" href="/contact" data-magnetic="0.4" data-cursor="Say hello">
                <span>Get in touch</span>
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
