import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import franceStudio from "../../../public/images/france-portrait-studio.jpg";
import franceSummit from "../../../public/images/france-asean-summit.jpg";
import franceTrack from "../../../public/images/france-running-track.jpg";
import franceBw from "../../../public/images/france-portrait-bw.jpg";
import franceOutdoors from "../../../public/images/france-outdoors.jpg";
import { education, honors, linkedInUrl, profileRoles } from "@/lib/site-content";
import { ProfessionalExperience } from "@/components/professional-experience";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Olga France Blas-Obias: registered nurse turned growth strategist, TEDx speaker and United Nations Sustainability Honorary Advisor.",
};

export default function AboutPage() {
  return (
    <PageTransition>
    <main id="main-content" className="content-page profile-page">
      <header className="page-heading shell">
        <h1 data-split>About France.</h1>
        <p>Nurse by training. Growth strategist by trade. Advocate by choice.</p>
      </header>

      <section className="about-section shell section-space" aria-labelledby="profile-title">
        <figure className="about-portrait-frame">
          <Image
            src={franceStudio}
            alt="Olga France Blas-Obias smiling in a black top, wearing a clip-on microphone"
            fill
            sizes="(max-width: 720px) calc(100vw - 40px), 420px"
            preload
            placeholder="blur"
            className="portrait-photo"
          />
        </figure>
        <div>
          <h2 id="profile-title" className="profile-name" translate="no">Olga France Blas-Obias</h2>
          <p className="about-lead">{profileRoles[0]}</p>
          {/* Her own words, from her LinkedIn profile. */}
          <blockquote className="about-quote">“I once dreamed of healing through medicine. Today, I heal through prevention.”</blockquote>
          <ul className="about-roles" aria-label="Professional background">
            {profileRoles.slice(1).map((role) => <li key={role}>{role}</li>)}
          </ul>
          <a className="text-link" href={linkedInUrl} target="_blank" rel="noopener noreferrer">
            Meet France on LinkedIn<ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <ProfessionalExperience />

      <section className="credentials-section shell" aria-label="Education and recognition">
        <div>
          <h2>Education.</h2>
          <ul className="credential-list">
            {education.map((item) => (
              <li key={item.school}>
                <p className="credential-year">{item.years}</p>
                <div>
                  <h3 translate="no">{item.school}</h3>
                  <p>{item.degree}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Recognition.</h2>
          <ul className="credential-list">
            {honors.map((item) => (
              <li key={item.title}>
                <p className="credential-year">{item.year}</p>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.issuer} · {item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
          <a className="text-link" href={linkedInUrl} target="_blank" rel="noopener noreferrer">
            All honours on LinkedIn<ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section className="personal-moments shell section-space" aria-labelledby="moments-title">
        <div className="section-heading">
          <h2 id="moments-title">Beyond the biography.</h2>
        </div>
        <p className="section-intro">A few moments from France’s event album and everyday life. She also runs for causes: in 2021 she completed World Vision’s Global 6K for Water, covering 60.1 km.</p>
        <div className="moments-grid">
          <figure>
            <div className="moment-photo-frame"><Image src={franceSummit} alt="France facing the ASEAN Business & Investment Summit 2026 display" fill sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 22vw" className="moment-photo" /></div>
            <figcaption>At the ASEAN Business & Investment Summit 2026.</figcaption>
          </figure>
          <figure>
            <div className="moment-photo-frame"><Image src={franceTrack} alt="France smiling on an outdoor running track" fill sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 22vw" className="moment-photo" /></div>
            <figcaption>A moment at the running track.</figcaption>
          </figure>
          <figure>
            <div className="moment-photo-frame"><Image src={franceBw} alt="Black-and-white portrait of France smiling" fill sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 22vw" className="moment-photo" /></div>
            <figcaption>A portrait in black and white.</figcaption>
          </figure>
          <figure>
            <div className="moment-photo-frame"><Image src={franceOutdoors} alt="France smiling outdoors in a blue and white patterned dress" fill sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 22vw" className="moment-photo" /></div>
            <figcaption>Outdoors, in the sun.</figcaption>
          </figure>
        </div>
      </section>

      <section className="page-next shell" aria-labelledby="about-next-title">
        <div>
          <h2 id="about-next-title">The ideas behind the work.</h2>
          <p>Explore the journal on business strategy, sustainability and shared learning.</p>
        </div>
        <Link className="text-link" href="/insights">Explore insights<ArrowRight size={19} aria-hidden="true" /></Link>
      </section>
    </main>
    </PageTransition>
  );
}
