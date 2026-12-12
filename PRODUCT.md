# France

<!-- impeccable:product-schema 1 -->

## Platform

web

## Product Purpose

A personal website for Olga France Blas-Obias. The user confirmed that the primary visitor action is to read her insights. The site also introduces her background, interests, speaking, projects, advocacy, and opportunities to collaborate.

The user explicitly requested a multi-page site: /about, /speaking, /projects and /contact are dedicated navbar destinations alongside /insights and its article routes. The homepage introduces the site with the portrait opening, visual story links and journal previews. Main navigation must use these real page URLs rather than homepage section anchors.

## Users

Readers interested in France's perspectives on entrepreneurship, business strategy, sustainability, mentorship, and thought leadership. More specific audience demographics and reader research remain open decisions.

## Capabilities and Constraints

Existing implementation: Next.js App Router, React, TypeScript, Tailwind CSS, and customised shadcn/ui components. Sanity publishing, enquiry email, and production hosting remain unconfigured.

Supplied photographs include a close-up portrait, ASEAN event images, a Go Negosyo photograph and a running-track photograph. The user also supplied six Facebook reels downloaded on 21 November 2026. Three captioned professional clips are selected for the website: a TEDx Rizal Street excerpt, a panel conversation and a Green Earth talk. Other downloads remain untouched. Event photographs do not establish unprovided speaking roles or endorsements. The user supplied France's LinkedIn About text: United Nations SDG & TEDx Speaker; Health & Sustainability Advisor; Certified Digital Marketer; Growth Strategist; Purpose-Driven Organizations and Community Builder. Preserve those descriptions without inferring additional credentials or employment facts.

The user subsequently supplied LinkedIn Experience screenshots covering roles at Sustainability PH, the Department of Economy, Planning, and Development, United Nations, TeamViser Co., The Green Earth Group, TED Conferences, Go Negosyo, GLG, Pfizer, AstraZeneca and RISE Lending Corporation. The About page uses their role titles, dates and supplied employment types, with concise responsibility summaries in src/lib/experience.ts. These are supplied profile statements, not independently verified appointments. Do not infer further endorsements, achievements, named clients, contract terms, locations or tenure totals. A longer biography, articles, testimonials, client logos, project outcomes remain unsupplied. Illustrative editorial content must be labelled as such.

Contact offers a direct mailto link to olgafranceb@gmail.com, supplied by the user from France's LinkedIn contact information, alongside her LinkedIn profile. Preserve keyboard navigation, responsive layouts, reduced-motion support, and meaningful image descriptions.

## Brand Commitments

The client's stated direction: minimalist, sophisticated, warm, and purpose-driven; professional without feeling overly corporate. Her supplied profile line is “Growing businesses, people and purpose”.

The user rejected the first design as ugly and generic despite the installed skills. Its cream, olive, terracotta, repeated italic headings, identical section treatment, and decorative shapes are rejected implementation choices, not a required visual identity. A redesign is authorised.

The user also rejected the subsequent text-led catalogue and supplied visual references, explicitly preferring the final Oviron consulting screenshot. That version used an immersive portrait, overlaid navigation and concise copy, a citron reading action, and a visual story strip. It superseded the catalogue's essay-first composition while keeping reading insights the primary action. Temporary media placeholders are authorised.

The later instruction “lets build that instead bro” replaces the Oviron treatment with the supplied Hameed eyewear reference: warm taupe and porcelain, a rounded ink frame, layered portrait, outline background lettering and a floating featured-insight panel. This explicit warm-neutral choice supersedes earlier palette guidance. Preserve the multi-page structure, all supplied experience data and reading priority. A derived transparent portrait cutout is authorised for this composition; retain the original supplied photographs and do not invent the subject's body, clothing or credentials.

The latest instruction “lets use that at inspiration instead bro” replaces the framed eyewear composition with the supplied ÉLANORA fashion reference's open portrait hero, refined upright serif headlines, warm neutrals and editorial spacing. Adapt its visual language to France's personal publication: read insights first, then background and speaking. Keep all separate pages and supplied facts. Do not carry over retail controls or fabricate social proof. The former rounded outer frame, outline lettering and floating article panel are superseded. See docs/elanora-direction.md.

The user subsequently requested the downloaded photos/reels and more color. Preserve the open editorial layout and reading priority. Powder blue drawn from the portrait fills the hero's right field; deep blue carries actions and the reel section; soft gold closes the homepage. Home and Speaking include click-to-play reels (since 10 December 2026: four on Home, all five on Speaking, adding a tourism talk and the Learn2Lead Sustainability event) with sound, native controls and no automatic video download. About adds summit and running-track photographs. These are authorised additions to the existing design, not a replacement visual identity.

The user then rejected the result as "generic AI slop" and asked for Instagram/Awwwards-level interactivity and animation. The motion redesign (December 2026) keeps the palette, typography, facts and reading priority, and adds: GSAP (ScrollTrigger, SplitText) with Lenis smooth scrolling; an intro loader; a magazine-masthead hero (the name set huge behind the cutout portrait) with mouse parallax; crossed role marquees that react to scroll speed; a scroll-scrubbed manifesto; a pinned horizontal career journey; stacking topic cards; a hover-wipe journal index; a custom cursor with magnetic buttons; and curtain page transitions via React `<ViewTransition>`. Every scripted effect is skipped under reduced motion, and the content stays fully visible and usable without it. Shared scroll effects are declared with data attributes (`data-split`, `data-reveal`, `data-scrub-words`, `data-parallax`, `data-clip`); see src/components/motion/scroll-effects.tsx.

The user then said the site still did not look current enough and asked to match the vibe of a Premium Jiro template (a dark business-consulting design with an orange glow) without copying it. The Ember reskin (10 December 2026) keeps every page, supplied fact, the reading priority and the motion system. It changes the look: a warm black ground, an ember-gold glow drawn from the gold she wears, her powder blue for the portrait card, Hanken Grotesk headings with two-tone headlines, a floating glass pill header, pill buttons, a rounded hero panel whose portrait card leans toward the pointer and which tips back in 3D on scroll, and a matching closing panel. None of the template's copy, logo, section sequence or social-proof claims were carried over. See the Ember section of DESIGN.md.

The user then asked for marketing-led copy grounded in buyer psychology (10 December 2026). The hero headline is now "Growth that does good." Her profile line is kept as the brand line in the footer and the loader. The homepage gained a credentials row under the hero buttons, four counted facts, a "Three ways to work together" section (organisers, founders, partners) and earlier placement of the reels. Speaking gained a four-step "how an invitation works" card. Reading insights remains the hero's primary action. The rationale and copy rules are in docs/messaging-strategy.md.

On 11 December 2026 the user asked to follow France's original brief more closely: "minimalist, sophisticated, warm and purpose-driven; professional but not too corporate". Four elements that repeated content or added noise were removed: the cursor ribbon, the crossed role tapes, the counted stats row and the two hero chips. Every section, the hero tilt, the pinned career journey, the reels and the stacking idea cards stay. AI-generated video was tried for the homepage the same day and rejected, because it said nothing about France. Don't add AI scenery.

On 12 December 2026, before France's first review, four fixes. The idea-card titles scale down on phones, because the single word "Entrepreneurship" at a fixed 44px made the cards, and the whole homepage, wider than a 360px screen. Shared links show a preview card (src/app/opengraph-image.jpg, rendered from the hero's design with her original portrait) with each page's own title and description. "Thought leadership", the fifth pillar of her brief, closes the hero's topic line and labels the homepage journal. The About album runs four across on desktop instead of leaving the right third of the screen empty.

The same day, the first deploy showed the hero tilt was broken, not just strong. Its 3D perspective had been animating up from zero with the scroll, so the slightest scroll bent the panel into a steep trapezoid. The perspective is now fixed, and the panel starts flat and leans back gradually.

Later that day the user dropped the custom cursor as unnecessary; they had taken it for a glitch in a screenshot. The magnetic buttons stay. The phone menu was a stock slide-in drawer that looked generic. It is now the header pill unfolding into a full-screen ember panel, with large numbered links that rise in turn and the current page in gold with the brand's ember dot. Her avatar sits at the foot with email and LinkedIn.

## Open Decisions

Display name: on 10 December 2026 the user said France prefers "Oh France" or "Mrs O" over plain "France". "Oh France" is her verified Facebook page name ("Misis O" is its alternate name, and her Instagram is misis_o.france). It is now the site's brand: the header and footer wordmark, the mobile menu, page titles and an amber "O" favicon. Body copy still calls her France, and her full name stays for credibility. Whether to use "Misis O" anywhere awaits France's confirmation. Final biography and article copy, publication cadence, project evidence and the production domain remain unconfirmed. The messaging strategy recommends making "Invite France to speak" the hero's primary action until France's real articles replace the sample previews. That is awaiting the user's decision.

Performance pass (10 December 2026): the intro loader was removed, because it hid the site for 3.2 s on desktop and 6.9 s on a throttled phone. The hero's entrance moved to CSS and the video posters are now resized. Measured on a production build: desktop LCP went from 3.5 s to 2.0 s, throttled-phone LCP from 4.4 s to 3.4 s, CLS stays 0 and scrolling is smooth. The brand line now appears only in the footer.

### Decisions (Dec 2026 UI/UX upgrade)

- The client's brief (her own words): minimalist, sophisticated, warm and purpose-driven; professional but not too corporate. Personal brand around entrepreneurship, business strategy, sustainability, mentorship and thought leadership. Platform for insights, advocacies, speaking engagements, projects and collaborations — an evolving digital space.
- Education (Ateneo MBA, Universidad de Santa Isabel nursing) and two honours (Nestlé Brand Messaging Champion 2022 & 2023, CDM Certified Digital Marketing Professional 2020) come from supplied LinkedIn screenshots. On 10 December 2026 the user supplied her LinkedIn profile PDF, which added Nestlé (Regional Account Lead 2018–2023), Capvision, a franchising company, Pfizer achievements (2017 Asia Pacific Brand Messaging Champion, 231% territory growth), academic honours and her own TEDx line, "I once dreamed of healing through medicine. Today, I heal through prevention." The PDF lists only the top honours; the rest of the 14 on LinkedIn remain unsupplied.
- No third-party logos (UN, TED/TEDx, Pfizer, Nestlé, Ateneo): UN emblem use is legally restricted and TED rules forbid endorsement-style use. Organisations appear as serif text. Her own ventures' logos (TeamViser Co., The Green Earth Group) are fine once supplied.
- The speaking booking form has a server action + Resend path (10 December 2026) that turns on when `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are set (see .env.example). Until a Resend account and a verified sending domain exist in the client's name, it opens a pre-filled mailto. A hidden honeypot field is the only spam guard. Add rate limiting if spam gets through.
- Insights search is deferred until there are roughly 10+ articles.
- Have the client confirm the homepage career summary ("From healthcare to purposeful growth") before launch.

### Assets requested from the client

6–10 high-res photos (TEDx stage, mentoring/workshops, venture work, candid, one wide landscape); TEDx talk video link; TeamViser Co. and Green Earth Group logos and colours; 2–3 testimonials with name, title and permission; 2–3 real articles (LinkedIn posts work); preferred public name; remaining honours and education.
