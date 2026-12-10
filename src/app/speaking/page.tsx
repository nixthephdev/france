import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
// A frame from her tourism talk: real stage proof for organisers.
import franceStage from "../../../public/images/france-stage-tourism.jpg";
import { BookingForm } from "@/components/booking-form";
import { contactEmail, profileRoles } from "@/lib/site-content";
import { ReelGallery } from "@/components/reel-gallery";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = {
  title: "Speaking & Mentorship",
  description: "Invite TEDx speaker and UN Sustainability Honorary Advisor Olga France Blas-Obias to speak on sustainability, health, entrepreneurship and growth.",
};

// The form sends directly once Resend is configured (see actions.ts); until then it opens a pre-filled email.
const canSend = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);

const steps = [
  { title: "Pick your topics", text: "Choose one or more themes and a format: in person, virtual or hybrid." },
  { title: "Add the essentials", text: "Your name, email, organisation, preferred date and expected audience." },
  canSend
    ? { title: "Send it", text: "It goes straight to France. No email app needed." }
    : { title: "Send the email", text: "Your email app opens with everything filled in. Review it, then send." },
  { title: "Shape it together", text: "Agree the theme, length and format that suit your audience." },
];

export default function SpeakingPage() {
  return (
    <PageTransition>
    <main id="main-content" className="content-page speaking-page">
      <header className="page-heading shell">
        <h1 data-split>Speaking & mentorship.</h1>
        <p>Talks and conversations that connect health, sustainability and business growth, grounded in real work: from mentoring MSMEs to advising on the Global Goals.</p>
      </header>

      <section className="speaking-section" aria-labelledby="speaking-topics-title">
        <div className="speaking-inner shell section-space">
          <figure className="event-figure">
            <div className="event-photo-frame">
              <Image
                src={franceStage}
                alt="France on stage beside a lectern, speaking into a microphone and gesturing"
                fill
                sizes="(max-width: 720px) calc(100vw - 56px), 420px"
                preload
                placeholder="blur"
                className="event-photo"
              />
            </div>
            <figcaption>On stage during her talk on responsible travel.</figcaption>
          </figure>
          <div className="speaking-copy">
            <h2 id="speaking-topics-title">What France brings <span className="tone-muted">to your stage.</span></h2>
            <p>{profileRoles[0]}. France connects the Global Goals to everyday decisions about food, health and how businesses grow, turning big frameworks into choices people can act on. She has also hosted Nestlé events for audiences of more than 1,000.</p>
            <div className="featured-talk">
              <p className="featured-talk-label">Featured talk · TEDxRizalStreetYouth, 2025</p>
              <p className="featured-talk-title">“Writing a Healthier Tomorrow: The Next Pages of Food and Sustainability”</p>
              <p className="featured-talk-summary">How everyday food choices can become powerful acts of change, for our health, for animals and for the planet.</p>
              <a className="featured-talk-link" href="#speaking-reels-tedx">
                Watch an excerpt<ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <ul className="speaking-topics">
              <li>Entrepreneurship and business strategy</li>
              <li>Sustainability and advocacy</li>
              <li>Mentorship and thought leadership</li>
            </ul>
            <a className="reading-button" href="#invite">
              Invite France to speak<ArrowDown size={19} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ReelGallery id="speaking-reels" />

      <section className="booking-section shell section-space" id="invite" aria-labelledby="invitation-title">
        <div className="booking-introduction">
          <h2 id="invitation-title">Invite France to speak.</h2>
          <p>
            A few details and about two minutes.{" "}
            {canSend ? "Your invitation goes straight to France." : "Your email app opens with everything filled in, ready to send."}
          </p>
          {/* Spelling out what happens next removes the uncertainty that stops people from sending. */}
          <ol className="steps-card" aria-label="How an invitation works">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-number" aria-hidden="true">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="content-note">Prefer to write freely? Email <a className="inline-link" href={`mailto:${contactEmail}`}>{contactEmail}</a> or visit the <Link className="inline-link" href="/contact">contact page</Link>.</p>
        </div>
        <BookingForm canSend={canSend} />
      </section>
    </main>
    </PageTransition>
  );
}
