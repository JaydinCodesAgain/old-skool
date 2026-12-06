export type PartnerSector =
  | "All"
  | "Ecosystem"
  | "Corporate"
  | "SME"
  | "Logistics"
  | "Property";

export interface PartnerCompany {
  id: string;
  name: string;
  sector: Exclude<PartnerSector, "All">;
  featured?: boolean;
  shortTag: string;
  description: string;
}

export const PARTNER_COMPANIES: PartnerCompany[] = [
  {
    id: "rlabs",
    name: "RLabs",
    sector: "Ecosystem",
    featured: true,
    shortTag: "Community Innovation & Youth Empowerment",
    description:
      "Collaborating on community-rooted youth development, digital skills readiness, and social innovation pathways across Cape Town.",
  },
  {
    id: "soar-soak",
    name: "SOAR / SOAK",
    sector: "Ecosystem",
    featured: true,
    shortTag: "Social Development & Skills Co-Delivery",
    description:
      "Strategic empowerment collaboration focused on uplifting under-served talent through structured mentorship, activation, and sustainable livelihoods.",
  },
  {
    id: "jonathan-baartman",
    name: "Jonathan Baartman Engineering",
    sector: "SME",
    shortTag: "Engineering & Growth Advisory",
    description:
      "Business development strategy, operational problem-solving, and deadline-driven commercial advisory.",
  },
  {
    id: "gearmaxbfn",
    name: "GEARMAXBFN (Pty) Ltd",
    sector: "Corporate",
    shortTag: "Commercial & Funding Partner",
    description:
      "Strategic business consulting and commercial growth advisory built on trust and follow-through.",
  },
  {
    id: "essence-hair",
    name: "Essence Hair & Beauty",
    sector: "SME",
    shortTag: "SME Resilience & Turnaround",
    description:
      "Hands-on business mentorship, client retention strategy, and practical cashflow support.",
  },
  {
    id: "sa-lending-network",
    name: "SA Flexible Lending Network",
    sector: "Corporate",
    shortTag: "Flexible SME Capital Partners",
    description:
      "Partnered South African business lenders enabling customised 5-day repayment cycles and revolving capital.",
  },
  {
    id: "cape-estates",
    name: "Cape Residential & Commercial Estates",
    sector: "Property",
    shortTag: "Greenery & Maintenance Contracts",
    description:
      "Year-round lawn care, home maintenance, aluminium work, and property upkeep delivered via Old S Green.",
  },
  {
    id: "western-cape-supply",
    name: "Western Cape SME Freight & Moves",
    sector: "Logistics",
    shortTag: "Commercial Relocations & Supply",
    description:
      "Insured office relocations, scheduled stock drops, and last-mile transport powered by Hop & Drop.",
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
  highlight: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    highlight:
      "His professionalism is out of this world, Charles is always trustworthy, and he is a man of sheer will.",
    quote:
      "It has always been a pleasure for me to deal with Charles. He is a man of integrity, has extensive knowledge in business, and can solve problems effectively. He is on point with deadlines and never fails to amaze.",
    author: "Jonathan Baartman",
    company: "Jonathan Baartman Engineering",
  },
  {
    highlight:
      "Unflinching in integrity and professionalism over the years of our business dealings.",
    quote:
      "It's because of his understanding of my business — which as one of his clients he made a priority to understand — that I can say he is one of the reasons my doors are still open. He always has the best interests of the people he deals with at heart.",
    author: "Jean Beaumont",
    company: "Essence Hair and Beauty",
  },
  {
    highlight: "Extensive knowledge in business and solves problems effectively.",
    quote:
      "It has always been a pleasure to deal with Charles. He is always trustworthy and a man of sheer will. With future endeavours, I would recommend him without hesitation because of his commitment and dedication.",
    author: "Leadership Team",
    company: "GEARMAXBFN (Pty) Ltd",
  },
];

export interface ImpactMilestone {
  year: string;
  phase: string;
  title: string;
  description: string;
  metrics: string;
}

export const IMPACT_TIMELINE: ImpactMilestone[] = [
  {
    year: "Foundation",
    phase: "01",
    title: "Old School Business Development Launches",
    description:
      "Charles Carstens establishes Old School Business Development in Cape Town to help SMEs and startups grow revenue through tried-and-tested sales strategy, business analysis, and honest hands-on consulting.",
    metrics: "SME Strategy • Sales Training • Flexible Capital",
  },
  {
    year: "Community Pivot",
    phase: "02",
    title: "Birth of the R.E.A.C.H. Empowerment Framework",
    description:
      "Recognising the gap between classroom certificates and real employment for local youth from Grade 10 upwards, Old School designs R.E.A.C.H. — Recruit, Equip, Activate, Create Earning, Hand Value Back.",
    metrics: "Accessible from Std 8 / Grade 10+",
  },
  {
    year: "Ecosystem",
    phase: "03",
    title: "Strategic Collaborations with RLabs & SOAR/SOAK",
    description:
      "Partnering with pioneering community organisations to broaden learner recruitment, structured social development, and real mentorship across Cape Town communities.",
    metrics: "Ecosystem Co-Delivery • Community ROI",
  },
  {
    year: "Expansion",
    phase: "04",
    title: "Operating Subsidiaries Built as Living Classrooms",
    description:
      "Launching Old S Green (Greenery & Home Maintenance), Hop & Drop Logistics, and Old School GCWR (Garage Cleaning & Waste Recycling) so Academy learners activate directly on paid client jobs.",
    metrics: "4 Active Service Pillars • Paid On-the-Job Placement",
  },
  {
    year: "Today & Next",
    phase: "05",
    title: "Old School Academy, IT Solutions & Digital Course Platform",
    description:
      "Scaling practical business, trade, and IT training alongside flexible SME funding partnerships — blending traditional old-school values with modern creative thinking.",
    metrics: "Multi-Track Digital Hub • Scalable B-BBEE / CSI Impact",
  },
];
