import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ReelPlayer } from "@/components/reel-player";
import { reels } from "@/lib/reels";
import { advocacies, programmes, ventures } from "@/lib/site-content";
import { PageTransition } from "@/components/motion/page-transition";

const greenEarthReel = reels.find((reel) => reel.id === "green-earth")!;

export const metadata: Metadata = {
  title: "Projects & Advocacy",
  description: "The ventures, advocacies and programmes behind France's purpose-driven work: TeamViser Co., The Green Earth Group, and the Sustainable Development Goals.",
};

export default function ProjectsPage() {
  return (
    <PageTransition>
    <main id="main-content" className="content-page projects-page">
      <header className="page-heading shell">
        <h1 data-split>Projects & advocacy.</h1>
        <p>Purpose, in practice: the ventures she builds, the Global Goals she advocates and the programmes she supports.</p>
      </header>

      <section className="shell" aria-labelledby="ventures-title">
        <h2 id="ventures-title" className="projects-heading">Ventures.</h2>
        <ul className="venture-grid">
          {ventures.map((venture) => (
            <li className="venture" key={venture.name}>
              <h3 translate="no">{venture.name}</h3>
              <p className="venture-role">{venture.role}</p>
              <p>{venture.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="venture-reel shell" aria-labelledby="green-earth-reel-title">
        <figure className="venture-reel-player">
          <ReelPlayer {...greenEarthReel} descriptionId="green-earth-reel-description" />
          <span className="sr-only" id="green-earth-reel-description">{greenEarthReel.description}</span>
        </figure>
        <div className="venture-reel-copy">
          <p className="venture-role">{greenEarthReel.context}</p>
          <h2 id="green-earth-reel-title">The Green Earth story, in her words.</h2>
          <p>France shares the thinking behind <span translate="no">The Green Earth Group</span>: healthier living and sustainable growth, from the farm to the table.</p>
          <Link className="text-link" href="/speaking#speaking-reels-title">More talks and conversations<ArrowUpRight size={19} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="advocacy-band section-space" aria-labelledby="advocacy-title">
        <div className="shell">
          <div className="advocacy-heading">
            {/* Headline in her own words, from her pinned Facebook post. */}
            <h2 id="advocacy-title">From global goals <span className="tone-muted">to local tables.</span></h2>
            <p>As a United Nations Sustainability Honorary Advisor, France helps leaders, businesses and institutions align with the SDGs, so sustainability becomes a culture and a long-term strategy, not just a project. Her focus is three goals.</p>
          </div>
          <ul className="advocacy-grid">
            {advocacies.map((item) => (
              <li key={item.goal}>
                <div className="sdg-tile" style={{ backgroundColor: item.color }}>
                  <span className="sdg-number"><span className="sr-only">Sustainable Development Goal </span>{item.goal}</span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell section-space" aria-labelledby="programmes-title">
        <h2 id="programmes-title" className="projects-heading">Programmes & collaborations.</h2>
        <ul className="programme-list">
          {programmes.map((item) => (
            <li key={item.name}>
              <p className="programme-organisation" translate="no">{item.organisation}</p>
              <div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="content-note programme-note">Project stories and photographs are coming soon.</p>
      </section>

      <section className="page-next shell" aria-labelledby="projects-next-title">
        <div>
          <h2 id="projects-next-title">Have a project in mind?</h2>
          <p>France welcomes collaborations on sustainable business, community initiatives and mentorship.</p>
        </div>
        <Link className="text-link" href="/contact">Discuss a collaboration<ArrowUpRight size={19} aria-hidden="true" /></Link>
      </section>
    </main>
    </PageTransition>
  );
}
