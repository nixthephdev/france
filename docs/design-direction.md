# Design direction and content handoff

## Audience and intended journey

The user confirmed that reading France's insights is the primary visitor action. Potential collaborators, event organisers, and people interested in mentorship are secondary audience hypotheses to validate with France.

The homepage opens with a full-width warm studio field, France's real portrait, her purpose statement and a direct Read insights action. The user chose the supplied ÉLANORA reference as inspiration, replacing the framed eyewear composition. About, Speaking, Projects and Contact retain dedicated pages with real navigation routes. A topic index, disclosed journal previews and an event feature continue the homepage. This is a design hypothesis, not a measured conversion result.

## Decisions

- Use ivory, warm studio neutrals, dark ink actions, upright Baskervville headlines and Hanken Grotesk body text. The open composition replaces the outer frame, outline lettering and floating panel.
- Use the existing transparent cutout of the supplied portrait for the opening; preserve the original photograph for About. The Go Negosyo photo appears in the homepage conversation feature; the original ASEAN photo remains on Speaking, and summit/track photographs appear on About, with neutral captions. No artificial body extension or altered credentials.
- Use plain navigation labels and a consistent contact action.
- Place real evidence alongside claims once available. Never fill credibility gaps with invented logos, metrics, testimonials, or affiliations.
- Show sample articles as editorial previews, with conspicuous disclosures on their dedicated reading pages. Do not use modals for reading.
- Use shadcn/ui for keyboard-aware mobile navigation, styled to the brand. Components complement Next.js and Tailwind.
- Keep readable line lengths, visible focus states, descriptive headings, and reduced-motion support.
- Contact offers Email France (mailto:olgafranceb@gmail.com) and LinkedIn. The email action opens the visitor's email application; the website does not submit an enquiry itself.

## Content to request from France

1. Preferred public name, a 60-word introduction, and a longer approved biography.
2. A portrait with permission to use it; ideally a high-resolution image with room around the subject.
3. Two or three speaking or work photographs; an optional captioned speaking clip and video poster.
4. Two or three projects: challenge, her exact role, partners allowed to be named, dates, and substantiated outcomes.
5. Two initial insights or existing articles with permission to republish.
6. Confirmed speaking themes, audience, format, mentorship scope, and preferred enquiry contact.
7. Approved testimonials and client or organisation logos only if she wants them and has permission.
8. Confirm the reading-first priority with France and supply any further reader/audience research.

The portrait and ASEAN photograph are supplied assets. The About page uses the five professional descriptions and the subsequent Experience screenshots supplied by the user. Experience is grouped by organisation, with month/year dates and native expandable responsibility summaries; screenshot tenure totals are omitted because they become stale. A longer biography remains to be supplied. The Projects page explains that stories are coming soon and includes a labelled project-photo placeholder. Three supplied captioned reels now appear on Home and Speaking; see docs/media-color-update.md. Proposed article topics remain drafts. CMS, email delivery, and analytics require separate implementation and configuration.

## Validation

Check mobile navigation focus containment, Escape dismissal, focus return, anchor targets, topic filters, reading routes, horizontal overflow, keyboard navigation, reduced motion, readability, and production compilation. Before launch, test the site's key tasks with representative visitors; visual appeal does not establish usability by itself.
