"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Tabs } from "radix-ui";
import { chapters } from "@/lib/experience";
import { linkedInUrl } from "@/lib/site-content";

const monthYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(date: string) {
  return monthYear.format(new Date(`${date}-01T00:00:00Z`));
}

export function ProfessionalExperience() {
  return (
    <section className="experience-section shell" id="experience" aria-labelledby="experience-title">
      <div className="section-heading">
        <h2 id="experience-title">Professional experience.</h2>
        <a className="text-link" href={linkedInUrl} target="_blank" rel="noopener noreferrer">
          View on LinkedIn<ArrowUpRight size={18} aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      <p className="section-intro">Three chapters: from healthcare to growth strategy and global goals.</p>

      <Tabs.Root className="career" defaultValue={chapters[0].id}>
        <Tabs.List className="career-chapters" aria-label="Career chapters">
          {chapters.map((chapter, index) => (
            <Tabs.Trigger className="career-chapter" value={chapter.id} key={chapter.id}>
              <span className="career-chapter-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="career-chapter-label">{chapter.label}</span>
              <span className="career-chapter-years">{chapter.years}</span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        {chapters.map((chapter) => (
          <Tabs.Content className="career-panel" value={chapter.id} key={chapter.id}>
            <p className="career-summary">{chapter.summary}</p>
            <ol className="timeline">
              {chapter.organisations
                .flatMap((organisation) => organisation.roles.map((role) => ({ organisation, role })))
                .sort((a, b) => b.role.startDate.localeCompare(a.role.startDate))
                .map(({ organisation, role }) => (
                  <li className="timeline-item" key={`${organisation.id}-${role.startDate}`}>
                    <p className="timeline-date">
                      <time dateTime={role.startDate}>{formatDate(role.startDate)}</time>
                      {" – "}
                      {role.endDate ? <time dateTime={role.endDate}>{formatDate(role.endDate)}</time> : "Present"}
                    </p>
                    <div className="timeline-body">
                      <h3>{role.title}</h3>
                      <p className="timeline-organisation">
                        <span translate="no">{organisation.name}</span>
                        {role.employmentType && <span>{role.employmentType}</span>}
                      </p>
                      <details className="experience-details">
                        <summary>
                          Role details
                          <span className="sr-only"> for {role.title} at {organisation.name}</span>
                          <ChevronDown size={17} aria-hidden="true" />
                        </summary>
                        <div className="experience-description">
                          {role.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        </div>
                      </details>
                    </div>
                  </li>
                ))}
            </ol>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </section>
  );
}
