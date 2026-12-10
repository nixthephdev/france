type ExperienceRole = {
  title: string;
  startDate: string;
  endDate: string | null;
  employmentType?: string;
  description: string[];
};

type ExperienceOrganisation = {
  id: string;
  name: string;
  roles: ExperienceRole[];
};

// Roles and month/year dates come from the user's LinkedIn Experience screenshots and the LinkedIn
// profile PDF supplied on 10 December 2026. Descriptions are concise summaries of that supplied text,
// not added credentials.
// null endDate records "Present" in the supplied profile; no stale tenure totals.
export const experience: ExperienceOrganisation[] = [
  {
    id: "sustainability-ph",
    name: "Sustainability PH",
    roles: [{
      title: "Member",
      startDate: "2026-09",
      endDate: null,
      description: [
        "Selected for Learn2Lead Sustainability (L2LS), Cohort 5, a 10-week leadership programme focused on practical sustainability and ESG within the Philippine context.",
        "Developing a sustainability-focused capstone project while deepening practice in ESG, regenerative approaches and sustainable business. Member of the Society of Sustainable Practitioners (SSP).",
      ],
    }],
  },
  {
    id: "depd",
    name: "Department of Economy, Planning, and Development",
    roles: [{
      title: "Member",
      startDate: "2026-07",
      endDate: null,
      employmentType: "Full-time",
      description: [
        "Member of the UN SDG Stakeholders’ Chamber under the Development Budget Coordination Committee–Subcommittee on SDGs (DBCC-SC SDG), supporting cross-sector collaboration on the Sustainable Development Goals, sustainable business practices and inclusive growth in the Philippines.",
        "Engages with government, business, civil society and other stakeholders to support implementation of the SDGs and sustainable development.",
      ],
    }],
  },
  {
    id: "united-nations",
    name: "United Nations",
    roles: [{
      title: "Sustainability Honorary Advisor",
      startDate: "2025-11",
      endDate: null,
      employmentType: "Part-time",
      description: [
        "Connects international sustainability frameworks with practical, local action, helping leaders, businesses and institutions align their goals with the SDGs so sustainability becomes a culture and a long-term strategy rather than a one-off project.",
        "Focuses on SDGs 3, 12 and 13: health and well-being, responsible consumption and production, and climate action, including the connections between nutrition, health and sustainability.",
      ],
    }],
  },
  {
    id: "teamviser",
    name: "TeamViser Co.",
    roles: [{
      title: "Founder",
      startDate: "2024-02",
      endDate: null,
      employmentType: "Full-time",
      description: [
        "Founded a consulting firm guiding individuals and entrepreneurs toward a Passion-Driven Career™ and supporting businesses with personalised Vision-to-Action Mentorship™.",
        "Leads business health pre-assessments, customer flow and experience strategies, activation plans and engagement frameworks, with actionable roadmaps, hands-on consulting and progress reviews for sustainable growth.",
      ],
    }],
  },
  {
    id: "green-earth-group",
    name: "The Green Earth Group",
    roles: [
      {
        title: "Chief Growth Partner",
        startDate: "2024-01",
        endDate: null,
        employmentType: "Part-time",
        description: [
          "Leads business growth for a purpose-driven collective founded in 2006, spanning Green Earth Café, Green Earth Farmcafé, Green Earth Residences, Healthy Creations and The Origins: a fully plant-based, farm-to-table-to-farm system.",
          "Develops ESG-driven sustainability initiatives and partnerships, supports launches and community engagement, and mentors cross-functional teams.",
        ],
      },
      {
        title: "Head of Marketing",
        startDate: "2023-10",
        endDate: "2023-12",
        employmentType: "Full-time",
        description: [
          "Oversaw creative direction, branding and long-term marketing strategy, including brand strategy and creative content.",
        ],
      },
    ],
  },
  {
    id: "ted-conferences",
    name: "TED Conferences",
    roles: [{
      title: "Speaker",
      startDate: "2025-10",
      endDate: null,
      employmentType: "Freelance",
      description: [
        "TEDxRizalStreetYouth speaker for Unwritten Pages, with the talk “Writing a Healthier Tomorrow: The Next Pages of Food and Sustainability.”",
        "Explores the connections between food, health, fitness and sustainability, including the impact of everyday food choices on people and the planet.",
      ],
    }],
  },
  {
    id: "go-negosyo",
    name: "Go Negosyo",
    roles: [{
      title: "Strategic Mentor",
      startDate: "2024-01",
      endDate: null,
      employmentType: "Freelance",
      description: [
        "Mentors aspiring and established entrepreneurs on business development, marketing and growth through Go Negosyo's mentorship programmes.",
        "Guides MSMEs on sustainable business models, branding and financial literacy, supporting inclusive opportunities for Filipino entrepreneurs.",
      ],
    }],
  },
  {
    id: "glg",
    name: "GLG",
    roles: [{
      title: "Industry Expert",
      startDate: "2024-02",
      endDate: "2024-03",
      employmentType: "Freelance",
      description: [
        "Industry expert in GLG's insight network, which connects business decision-makers with people who have first-hand industry experience, as a consulting member of its Asia Pacific council.",
      ],
    }],
  },
  {
    id: "capvision",
    name: "Capvision",
    roles: [{
      title: "Strategic Consultant",
      startDate: "2023-11",
      endDate: "2023-12",
      description: [
        "Advised multinational healthcare companies on market entry, pricing and distribution strategies in emerging markets.",
      ],
    }],
  },
  {
    id: "franchising",
    name: "Franchising company",
    roles: [{
      title: "Director of Franchise Management",
      startDate: "2023-06",
      endDate: "2023-10",
      description: [
        "Oversaw franchise management and brand standards across business development, training and onboarding, quality control, marketing and compliance.",
      ],
    }],
  },
  {
    id: "nestle",
    name: "Nestlé",
    roles: [{
      title: "Regional Account Lead",
      startDate: "2018-01",
      endDate: "2023-06",
      description: [
        "Led regional nutrition accounts with key consultants, nutritionist-dietitians and partner distributors, opening new private and government accounts across the Bicol region.",
        "Brand Champion and product trainer for flagship nutrition brands, and co-lead of the NHS 2022 and 2023 National Kick-Off Conference.",
        "Hosted Nestlé events including the Nutritherapy Forum (2022) and the Nestlé Service Awards (2021), attended by more than 1,000 employees.",
      ],
    }],
  },
  {
    id: "pfizer",
    name: "Pfizer",
    roles: [
      {
        title: "National Account Specialist",
        startDate: "2016-08",
        endDate: "2017-12",
        description: [
          "Supported product demand and key account relationships in rheumatology and immunology, working with healthcare professionals and business partners.",
          "Recognised in March 2017 as Messaging Champion of the Asia Pacific Region Brand Messaging Competition in Hong Kong.",
        ],
      },
      {
        title: "Sales, Hospital Accounts Team",
        startDate: "2015-04",
        endDate: "2016-07",
        description: [
          "Worked with the national hospital accounts team, handling key hospital accounts and pharmaceutical product promotion.",
          "Grew territory sales by 231% against the previous year and reached 134.4% of the 2015 year-to-date target; her territory won the 2015 Q3 Ace of the Quarter Award.",
        ],
      },
      {
        title: "Sales, Primary Care Team",
        startDate: "2013-09",
        endDate: "2015-03",
        description: [
          "Worked as a Professional Healthcare Representative in the national primary care team, handling hospital and medical-centre accounts in Metro Manila.",
          "Named Best PHR Trainee, Best in Product Knowledge and Best in Product Detailing for the pain team.",
        ],
      },
    ],
  },
  {
    id: "astrazeneca",
    name: "AstraZeneca",
    roles: [{
      title: "Sales, Customer Service Associate",
      startDate: "2012-09",
      endDate: "2013-08",
      description: [
        "Handled legacy-product brand promotion and managed relationships with trade partners, including pharmacies and supermarkets.",
      ],
    }],
  },
  {
    id: "rise-lending",
    name: "RISE Lending Corporation",
    roles: [{
      title: "Operations Researcher",
      startDate: "2012-01",
      endDate: "2012-09",
      description: [
        "Documented borrower eligibility and loan-processing policies, conducted surveys and analysed financial ratios, and helped develop an employment and education initiative.",
      ],
    }],
  },
];

// Groups the organisations above into career chapters for the About timeline.
export const chapters = [
  {
    id: "global-goals",
    label: "Sustainability & global goals",
    years: "2025 – Present",
    summary: "Advising on the SDGs, speaking on food and sustainability, and building ESG practice.",
    organisations: ["united-nations", "ted-conferences", "depd", "sustainability-ph"],
  },
  {
    id: "growth",
    label: "Founder, growth & mentorship",
    years: "2023 – Present",
    summary: "Founding TeamViser Co., growing The Green Earth Group, mentoring Filipino entrepreneurs and advising on strategy.",
    organisations: ["teamviser", "green-earth-group", "go-negosyo", "glg", "capvision", "franchising"],
  },
  {
    id: "foundations",
    label: "Foundations in health & nutrition",
    years: "2012 – 2023",
    summary: "Key accounts and brand work at Nestlé, Pfizer and AstraZeneca, after early work in operations research.",
    organisations: ["nestle", "pfizer", "astrazeneca", "rise-lending"],
  },
].map((chapter) => ({
  ...chapter,
  organisations: chapter.organisations.map((id) => {
    const organisation = experience.find((item) => item.id === id);
    if (!organisation) throw new Error(`Unknown organisation: ${id}`);
    return organisation;
  }),
}));
