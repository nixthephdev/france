import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import franceEvent from "../../../public/images/france-asean-event.jpg";
import { BookingForm } from "@/components/booking-form";
import { contactEmail, profileRoles } from "@/lib/site-content";
import { ReelGallery } from "@/components/reel-gallery";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = {
  title: "Speaking & Mentorship",
  description: "Explore speaking and mentorship conversations with Olga France Blas-Obias on entrepreneurship, sustainability and thoughtful leadership.",
};

export default function SpeakingPage() {
  return (
    <PageTransition>
    <main id="main-content" className="content-page speaking-page">
      <header className="page-heading shell">
        <h1 data-split>Speaking & mentorship.</h1>
        <p>Conversations about business, people and the future we want to build.</p>
      </header>

      <section className="speaking-section" aria-labelledby="speaking-topics-title">
        <div className="speaking-inner shell section-space">
          <figure className="event-figure">
            <div className="event-photo-frame">
              <Image
                src={franceEvent}
                alt="France standing in front of national flags at an ASEAN event"
                fill
                sizes="(max-width: 720px) calc(100vw - 56px), 420px"
                preload
                placeholder="blur"
                className="event-photo"
              />
            </div>
            <figcaption>France at an ASEAN event.</figcaption>
          </figure>
          <div className="speaking-copy">
            <h2 id="speaking-topics-title">Ideas to bring into the room.</h2>
            <p>{profileRoles[0]}. Connect with France about a speaking invitation, a mentorship opportunity, or a shared interest.</p>
            <div className="featured-talk">
              <p className="featured-talk-label">Featured talk · TEDxRizalStreetYouth, 2025</p>
              <p className="featured-talk-title">“Writing a Healthier Tomorrow: The Next Pages of Food and Sustainability”</p>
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
              Invite France<ArrowDown size={19} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ReelGallery id="speaking-reels" />

      <section className="booking-section shell section-space" id="invite" aria-labelledby="invitation-title">
        <div className="booking-introduction">
          <h2 id="invitation-title">Invite France to speak.</h2>
          <p>Share your topic, audience, date and format so France has the context for your invitation.</p>
          <p className="content-note">Prefer to write freely? Email <a className="inline-link" href={`mailto:${contactEmail}`}>{contactEmail}</a> or visit the <Link className="inline-link" href="/contact">contact page</Link>.</p>
        </div>
        <BookingForm />
      </section>
    </main>
    </PageTransition>
  );
}
