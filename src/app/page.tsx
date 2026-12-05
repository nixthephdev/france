import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import franceCutout from "../../public/images/france-portrait-cutout.png";
import franceNegosyo from "../../public/images/france-go-negosyo.jpg";
import { ReelGallery } from "@/components/reel-gallery";
import { RoleCycle } from "@/components/role-cycle";
import { articles, highlights, topics } from "@/lib/site-content";

export default function Home() {
  return (
    <main id="main-content" className="editorial-home">
      <section className="editorial-hero" aria-labelledby="hero-title">
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="hero-inner shell">
          <div className="hero-introduction">
            <p className="hero-kicker">
              Olga France Blas-Obias
              <span className="hero-kicker-divider" aria-hidden="true" />
              <RoleCycle roles={["Entrepreneur", "Strategic mentor", "TEDx speaker", "Sustainability advisor"]} />
            </p>
            <h1 id="hero-title">Growing businesses,<br />people and purpose.</h1>
            <p>Entrepreneur, mentor and sustainability advisor sharing ideas on business, thoughtful leadership and a more sustainable future.</p>
            <div className="hero-actions">
              <Link className="reading-button" href="/insights">Read insights<ArrowRight size={18} aria-hidden="true" /></Link>
              <Link className="hero-about-link" href="/about">Meet France<ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="hero-portrait-stage">
            <Image src={franceCutout} alt="Olga France Blas-Obias" fill sizes="(max-width: 720px) 100vw, 55vw" preload className="hero-cutout" />
          </div>
        </div>
      </section>

      <section className="highlights-band" aria-label="Current roles">
        <ul className="highlights-list shell">
          {highlights.map((item) => (
            <li key={item.label}>
              <span className="highlight-label" translate="no">{item.label}</span>
              <span className="highlight-detail">{item.detail}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="pillars-section shell section-space" aria-labelledby="pillars-title">
        <div className="pillars-introduction">
          <h2 id="pillars-title">What France champions.</h2>
          <p>Four threads run through everything France builds, advises and writes about.</p>
        </div>
        <ol className="pillar-grid">
          {topics.map((topic, index) => (
            <li key={topic.slug}>
              <Link className="pillar" href={"/insights?topic=" + topic.slug}>
                <span className="pillar-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{topic.label}</h3>
                <p>{topic.description}</p>
                <span className="pillar-link">Explore<ArrowRight size={16} aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="journal-section shell section-space" id="journal" aria-labelledby="insights-title">
        <div className="journal-introduction">
          <h2 id="insights-title">The journal.</h2>
          <p>A space for ideas on the way we build, lead and grow.</p>
          <Link className="text-link" href="/insights">View all insights<ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="journal-previews">
          <p className="journal-disclosure">Editorial previews · Sample writing pending France’s own articles.</p>
          <div className="journal-grid">
            {articles.map((article) => (
              <article className="journal-preview" key={article.slug}>
                <p className="journal-category">{article.category}</p>
                <h3><Link href={"/insights/" + article.slug}>{article.title}</Link></h3>
                <p className="journal-summary">{article.summary}</p>
                <Link className="text-link" href={"/insights/" + article.slug}>
                  Read preview<ArrowRight size={17} aria-hidden="true" />
                  <span className="sr-only">: {article.title}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-conversations shell" aria-labelledby="story-title">
        <figure className="conversation-figure">
          <div className="conversation-photo-frame">
            <Image src={franceNegosyo} alt="France seated in front of a Go Negosyo display" fill sizes="(max-width: 720px) 90vw, 48vw" className="conversation-photo" />
          </div>
          <figcaption>A moment at Go Negosyo.</figcaption>
        </figure>
        <div className="conversation-copy">
          <h2 id="story-title">From healthcare to purposeful growth.</h2>
          <p>France began as a registered nurse, built her career in healthcare sales and accounts at AstraZeneca and Pfizer, and was twice named Nestlé’s Brand Messaging Champion.</p>
          <p>Today she founds, mentors and advises: helping businesses grow in ways that are good for people and the planet.</p>
          <div className="conversation-links">
            <Link className="text-link" href="/about#experience">Her full background<ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link className="text-link" href="/speaking">Speaking & mentorship<ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <ReelGallery />

      <section className="home-invitation" aria-labelledby="home-contact-title">
        <div className="invitation-inner shell">
          <div>
            <h2 id="home-contact-title">Let’s keep the conversation going.</h2>
            <p>An idea, a speaking invitation, or a collaboration to explore.</p>
          </div>
          <Link className="reading-button" href="/contact">Get in touch<ArrowUpRight size={19} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
