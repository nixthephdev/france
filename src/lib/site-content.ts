export const linkedInUrl =
  "https://www.linkedin.com/in/olga-france-blas-obias-23912996/";

export const contactEmail = "olgafranceb@gmail.com";

// Transcribed from the LinkedIn About screenshot supplied by the user.
export const profileRoles = [
  "United Nations SDG & TEDx Speaker",
  "Health & Sustainability Advisor",
  "Certified Digital Marketer",
  "Growth Strategist",
  "Purpose-Driven Organizations and Community Builder",
];

export const navigation = [
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Speaking", href: "/speaking" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export const topics = [
  {
    label: "Entrepreneurship",
    slug: "entrepreneurship",
    description: "Helping founders and MSMEs turn ideas into businesses that last.",
  },
  {
    label: "Business strategy",
    slug: "business-strategy",
    description: "Growth roadmaps that serve the business, its people and its community.",
  },
  {
    label: "Sustainability",
    slug: "sustainability",
    description: "Bringing global goals into everyday decisions about food, health and business.",
  },
  {
    label: "Mentorship",
    slug: "mentorship",
    description: "Shared learning and honest conversations that help people grow.",
  },
];

// Highlights drawn from the supplied LinkedIn Experience screenshots.
export const highlights = [
  { label: "United Nations", detail: "Sustainability Honorary Advisor" },
  { label: "TEDx", detail: "Speaker, TEDxRizalStreetYouth" },
  { label: "TeamViser Co.", detail: "Founder" },
  { label: "Go Negosyo", detail: "Strategic Mentor" },
];

// From the supplied LinkedIn Education screenshot (two of three entries visible).
export const education = [
  {
    school: "Ateneo Graduate School of Business",
    degree: "Master of Business Administration",
    years: "2016 – Present",
  },
  {
    school: "Universidad de Santa Isabel",
    degree: "Bachelor's Degree, Registered Nursing",
    years: "2007 – 2011",
  },
];

// From the supplied LinkedIn honours screenshot and the LinkedIn profile PDF (10 December 2026).
// Years appear only where the source gives them.
export const honors = [
  {
    title: "Nestlé Brand Messaging Champion",
    issuer: "Nestlé",
    year: "2022 & 2023",
    detail:
      "Highest score in delivering the right message and brand content to key stakeholders, two years running.",
  },
  {
    title: "Certified Digital Marketing Professional",
    issuer: "CDM",
    year: "2020",
    detail: "Marketing analytics.",
  },
  {
    title: "Brand Messaging Champion and Sales Growth Award, Asia Pacific",
    issuer: "Pfizer",
    year: "2017",
    detail: "Messaging Champion of the Asia Pacific Region Brand Messaging Competition in Hong Kong.",
  },
  {
    title: "Annual Sales Achiever for Excellence Award",
    issuer: "Pfizer",
    year: "Twice",
    detail: "Received in two separate years.",
  },
  {
    title: "Cum Laude, Dean’s Lister and President’s Lister",
    issuer: "Academic honours",
    year: "",
    detail: "Academic distinctions.",
  },
  {
    title: "Batch Salutatorian and University President’s Service Medal",
    issuer: "Academic honours",
    year: "",
    detail: "Academic and service distinctions.",
  },
];

// Summarised from the supplied experience descriptions in experience.ts.
export const ventures = [
  {
    name: "TeamViser Co.",
    role: "Founder · Since 2024",
    description:
      "A consulting firm guiding individuals and entrepreneurs toward a Passion-Driven Career™ and supporting businesses with personalised Vision-to-Action Mentorship™: business health pre-assessments, actionable roadmaps and hands-on progress reviews.",
  },
  {
    name: "The Green Earth Group",
    role: "Chief Growth Partner · Since 2024",
    description:
      "A purpose-driven collective since 2006, behind Green Earth Café, Green Earth Farmcafé, Green Earth Residences, Healthy Creations and The Origins: plant-based dining, wellness and conscious entrepreneurship from farm to table and back to the farm.",
  },
];

// The SDGs named in her United Nations advisory role description.
export const advocacies = [
  {
    goal: 3,
    color: "#4c9f38",
    title: "Good health and well-being",
    description: "Connecting nutrition, everyday food choices and long-term health.",
  },
  {
    goal: 12,
    color: "#bf8b2e",
    title: "Responsible consumption and production",
    description: "Helping businesses make practical, lower-impact choices.",
  },
  {
    goal: 13,
    color: "#3f7e44",
    title: "Climate action",
    description: "Turning international frameworks into local, on-the-ground action.",
  },
];

export const programmes = [
  {
    name: "Learn2Lead Sustainability, Cohort 5",
    organisation: "Sustainability PH",
    description: "A 10-week sustainability and ESG leadership programme in the Philippine context.",
  },
  {
    name: "Go Negosyo mentorship",
    organisation: "Go Negosyo",
    description: "Mentoring Filipino MSMEs on sustainable business models, branding and financial literacy.",
  },
  {
    name: "SDG stakeholder collaboration",
    organisation: "Department of Economy, Planning, and Development",
    description: "Cross-sector work supporting the Sustainable Development Goals and inclusive growth.",
  },
];

export function readingMinutes(paragraphs: string[]) {
  const words = paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// Illustrative editorial drafts, not published articles or statements by France.
export const articles = [
  {
    slug: "meaningful-growth",
    category: "Business strategy",
    title: "What does meaningful growth look like?",
    summary:
      "Looking beyond the next milestone to the kind of business we want to build.",
    body: [
      "Growth can open new possibilities.",
      "It also creates a reason to pause and ask what success should mean: for a business, for the people within it, and for the communities around it.",
      "This proposed article would explore how purpose can guide strategic choices, with examples and reflections supplied by France.",
    ],
  },
  {
    slug: "a-longer-perspective",
    category: "Sustainability",
    title: "Small decisions. A longer perspective.",
    summary:
      "Finding practical ways to bring sustainability into everyday business choices.",
    body: [
      "Sustainability becomes easier to discuss when it is connected to real decisions.",
      "This proposed article would examine an everyday business choice, the people it affects, and the tradeoffs involved.",
      "France's own experience and examples would form the final story.",
    ],
  },
  {
    slug: "conversations-that-help-us-grow",
    category: "Mentorship",
    title: "The conversations that help us grow.",
    summary:
      "A reflection on listening, shared experience, and making room for others.",
    body: [
      "A useful conversation can begin with a thoughtful question.",
      "This proposed reflection would explore what mentorship looks like in practice, drawing on a story chosen by France.",
      "The final piece would include her perspective, lessons, and an invitation to keep learning together.",
    ],
  },
];
