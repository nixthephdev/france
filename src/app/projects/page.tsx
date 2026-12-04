import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { advocacies, programmes, ventures } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Projects & Advocacy",
  description: "The ventures, advocacies and programmes behind France's purpose-driven work: TeamViser Co., The Green Earth Group, and the Sustainable Development Goals.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="content-page projects-page">
      <header className="page-heading shell">
        <h1>Projects & advocacy.</h1>
        <p>The ventures, causes and collaborations behind purposeful work.</p>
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

      <section className="advocacy-band section-space" aria-labelledby="advocacy-title">
        <div className="shell">
          <div className="advocacy-heading">
            <h2 id="advocacy-title">Advocacies.</h2>
            <p>As a United Nations Sustainability Honorary Advisor, France focuses on three Sustainable Development Goals.</p>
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
  );
}
