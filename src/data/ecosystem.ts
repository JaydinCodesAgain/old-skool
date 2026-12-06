import type { BrandLogoVariant } from "@/components/ui/BrandLogo";

export type EcosystemCategory =
  | "All"
  | "Business & Capital"
  | "People & Skills"
  | "Operating Services";

export interface EcosystemItem {
  id: string;
  index: string;
  name: string;
  shortName: string;
  category: Exclude<EcosystemCategory, "All">;
  accentColor: string;
  accentSoft: string;
  tagline: string;
  whatItIs: string;
  whoItIsFor: string;
  problemSolved: string;
  nextActionLabel: string;
  nextActionHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  image: string;
  imageAlt: string;
  logoVariant?: BrandLogoVariant;
  highlights: string[];
}

export const ECOSYSTEM_ITEMS: EcosystemItem[] = [
  {
    id: "business-development",
    index: "01",
    name: "Business Development & Consulting",
    shortName: "Business Dev",
    category: "Business & Capital",
    accentColor: "#653819",
    accentSoft: "#F5EFEA",
    tagline: "Traditional commercial sense paired with direct execution.",
    whatItIs:
      "Hands-on commercial advisory led by founder Charles Carstens — covering business analysis, sales strategy, revenue planning, and operational discipline.",
    whoItIsFor:
      "SME owners, founders, and growing South African enterprises needing practical commercial direction rather than slide decks.",
    problemSolved:
      "Bridges the gap between a working business idea and consistent sales, structured operations, and dependable follow-through.",
    nextActionLabel: "Discuss Business Strategy",
    nextActionHref: "/it-partnerships",
    secondaryLabel: "See Client Endorsements",
    secondaryHref: "/experience",
    image: "/images/hopndrop-office.jpg",
    imageAlt: "Old School commercial office environment and business development planning",
    logoVariant: "main",
    highlights: [
      "Sales strategy, quoting discipline & client retention",
      "Practical business analysis & turnaround support",
      "Direct senior accountability with Charles Carstens",
    ],
  },
  {
    id: "academy",
    index: "02",
    name: "Old School Business Development Academy",
    shortName: "Academy",
    category: "People & Skills",
    accentColor: "#FE5000",
    accentSoft: "#FFF1EA",
    tagline: "Practical training paired with live, paid workplace activation.",
    whatItIs:
      "A practical business and trade training academy connected directly to the R.E.A.C.H. programme, equipping local learners from Std 8 / Grade 10 upwards.",
    whoItIsFor:
      "Motivated Cape Town youth (Std 8 / Grade 10+), parents seeking credible pathways, and corporate CSI/skills sponsors.",
    problemSolved:
      "Replaces disconnected classroom certificates with structured work readiness and real on-the-job placement inside active operating teams.",
    nextActionLabel: "Explore the Academy",
    nextActionHref: "/academy",
    secondaryLabel: "Explore R.E.A.C.H.",
    secondaryHref: "/reach",
    image: "/images/reach-community.jpg",
    imageAlt: "Learners and community participants in the Old School Academy and R.E.A.C.H. ecosystem",
    logoVariant: "reach",
    highlights: [
      "Accessible from Std 8 / Grade 10 upwards",
      "5 career tracks: Business Dev, Greenery, Logistics, Cleaning & IT",
      "Direct activation onto real subsidiary client projects",
    ],
  },
  {
    id: "old-s-green",
    index: "03",
    name: "Old S Green — Greenery & Home Maintenance",
    shortName: "Old S Green",
    category: "Operating Services",
    accentColor: "#006747",
    accentSoft: "#E6F2EE",
    tagline: "Nature's balance, crafted with year-round property care.",
    whatItIs:
      "Supervised garden care, horticulture, tree felling, irrigation, and full residential & commercial home maintenance across Cape Town.",
    whoItIsFor:
      "Homeowners, residential estates, commercial properties, and landlords who expect punctual, reliable recurring maintenance.",
    problemSolved:
      "Eliminates unreliable ad-hoc contractors with uniformed local crews delivering both outdoor greenery and property repairs under one roof.",
    nextActionLabel: "Request an Old S Green Quote",
    nextActionHref: "/subsidiaries?pillar=greenery",
    image: "/images/greenery-team.jpg",
    imageAlt: "Old S Green team working on garden care and property maintenance",
    logoVariant: "greenery",
    highlights: [
      "Lawn care, tree felling, pruning & water-wise irrigation",
      "Interior/exterior painting, gutters, carports & aluminium fittings",
      "Every booking creates live field training for R.E.A.C.H. learners",
    ],
  },
  {
    id: "hop-n-drop",
    index: "04",
    name: "HOP n Drop — Logistics & Movers",
    shortName: "HOP n Drop",
    category: "Operating Services",
    accentColor: "#FE5000",
    accentSoft: "#FFF1EA",
    tagline: "Fast, friendly, reliable local moves and commercial drops.",
    whatItIs:
      "Insured office relocations, residential moves, scheduled B2B stock deliveries, and careful local transport across Cape Town and the Western Cape.",
    whoItIsFor:
      "SMEs relocating offices, commercial businesses needing dependable local drops, and families moving home.",
    problemSolved:
      "Removes the risk of damaged stock, missed delivery windows, and hidden moving costs with transparent pricing and careful handling.",
    nextActionLabel: "Book HOP n Drop",
    nextActionHref: "/subsidiaries?pillar=hopndrop",
    image: "/images/hopndrop-team.jpg",
    imageAlt: "HOP n Drop moving and commercial delivery team at work",
    logoVariant: "hopndrop",
    highlights: [
      "Insured office relocations & commercial B2B supply drops",
      "Protective wrapping, careful loading & upfront quotes",
      "Direct WhatsApp scheduling & local fleet accountability",
    ],
  },
  {
    id: "gcwr-cleaning",
    index: "05",
    name: "Garage & Waste Cleaning (Old School GCWR)",
    shortName: "Garage & Waste",
    category: "Operating Services",
    accentColor: "#653819",
    accentSoft: "#F5EFEA",
    tagline: "Reuse, Refurbish, Repurpose — spotless spaces with purpose.",
    whatItIs:
      "Deep residential and commercial garage clear-outs, yard clearing, compliant non-building rubble removal, recycling sorting, and eWaste handling.",
    whoItIsFor:
      "Homeowners reclaiming cluttered garages, landlords turning over properties, and businesses needing tidy commercial sites.",
    problemSolved:
      "Turns overwhelming clutter and mixed site waste into clean, usable space while diverting salvageable goods to refurbishment and community reuse.",
    nextActionLabel: "Quote a Clear-Out",
    nextActionHref: "/subsidiaries?pillar=garage",
    secondaryLabel: "Waste & Recycling",
    secondaryHref: "/subsidiaries?pillar=waste",
    image: "/images/gcwr-team.jpg",
    imageAlt: "Old School GCWR team clearing, sorting, and deep cleaning a garage",
    logoVariant: "cleaning",
    highlights: [
      "Systematic 4-zone garage clearing & floor degreasing",
      "Responsible sorting, eWaste collection & recycling streams",
      "Usable furniture & appliances refurbished for community reuse",
    ],
  },
  {
    id: "it-solutions",
    index: "06",
    name: "IT Solutions & Digital Enablement",
    shortName: "IT Solutions",
    category: "Business & Capital",
    accentColor: "#2C180B",
    accentSoft: "#F5EFEA",
    tagline: "Practical digital systems built for everyday SME operations.",
    whatItIs:
      "Applied business technology support including cloud workspace setup, sales and admin workflows, device and Wi-Fi troubleshooting, and digital presence.",
    whoItIsFor:
      "Small and medium businesses needing dependable digital tools that cut admin friction without enterprise bloat.",
    problemSolved:
      "Fixes slow manual admin, scattered client records, and disconnected office tech with clear, maintainable systems.",
    nextActionLabel: "Explore IT Capability",
    nextActionHref: "/it-partnerships",
    image: "/images/hopndrop-office.jpg",
    imageAlt: "Modern SME workspace supported by Old School IT Solutions",
    highlights: [
      "Cloud workspaces, spreadsheets & client quoting workflows",
      "Office device, email & connectivity support",
      "Connected to Old School's IT Basics learner track",
    ],
  },
  {
    id: "funding-partnerships",
    index: "07",
    name: "Business Funding & Strategic Partnerships",
    shortName: "Funding & Partners",
    category: "Business & Capital",
    accentColor: "#006747",
    accentSoft: "#E6F2EE",
    tagline: "Cashflow-conscious working capital and shared-value partnerships.",
    whatItIs:
      "Flexible SME business funding through trusted South African lending partners alongside CSI, B-BBEE skills sponsorship, and ecosystem co-delivery models.",
    whoItIsFor:
      "Trading SMEs needing working capital that respects cashflow rhythms, plus corporates and organisations sponsoring R.E.A.C.H. youth pipelines.",
    problemSolved:
      "Replaces rigid bank repayment traps with 5-day Mon–Fri cycles and connects corporate development budgets to real, visible local work.",
    nextActionLabel: "Explore Funding & Partnerships",
    nextActionHref: "/it-partnerships#models",
    image: "/images/reach-community.jpg",
    imageAlt: "Old School strategic partnerships and community empowerment collaborations",
    highlights: [
      "Weekly, bi-weekly or monthly repayment options via SA lenders",
      "Mon–Fri 5-day cycles protecting weekend trading cashflow",
      "CSI / B-BBEE learner sponsorship & RLabs / SOAR co-delivery models",
    ],
  },
];

export const HERO_EXPLORER_CARDS = [
  {
    id: "business-development",
    label: "Business Development",
    eyebrow: "01 · Advisory",
    summary: "Commercial strategy, sales structure & hands-on SME consulting.",
    href: "/it-partnerships",
    accent: "#653819",
    surface: "#F5EFEA",
    image: "/images/hopndrop-office.jpg",
    imageAlt: "Old School Business Development commercial advisory",
  },
  {
    id: "academy",
    label: "Academy",
    eyebrow: "02 · Skills & R.E.A.C.H.",
    summary: "Practical business & trade training for Std 8 / Grade 10+ youth.",
    href: "/academy",
    accent: "#FE5000",
    surface: "#FFF1EA",
    image: "/images/reach-community.jpg",
    imageAlt: "Old School Business Development Academy and R.E.A.C.H.",
  },
  {
    id: "old-s-green",
    label: "Old S Green",
    eyebrow: "03 · Greenery & Property",
    summary: "Year-round garden care, tree felling & full home maintenance.",
    href: "/subsidiaries?pillar=greenery",
    accent: "#006747",
    surface: "#E6F2EE",
    image: "/images/greenery-team.jpg",
    imageAlt: "Old S Green greenery and property maintenance crew",
  },
  {
    id: "hop-n-drop",
    label: "HOP n Drop",
    eyebrow: "04 · Logistics",
    summary: "Insured office moves, local deliveries & fleet logistics.",
    href: "/subsidiaries?pillar=hopndrop",
    accent: "#FE5000",
    surface: "#FFF1EA",
    image: "/images/hopndrop-team.jpg",
    imageAlt: "HOP n Drop moving and delivery crew",
  },
  {
    id: "cleaning",
    label: "Cleaning Services",
    eyebrow: "05 · Old School GCWR",
    summary: "Garage clear-outs, deep cleaning, waste removal & eWaste recycling.",
    href: "/subsidiaries?pillar=garage",
    accent: "#653819",
    surface: "#F5EFEA",
    image: "/images/gcwr-team.jpg",
    imageAlt: "Old School GCWR garage and waste cleaning crew",
  },
  {
    id: "it-funding",
    label: "IT & Funding",
    eyebrow: "06 · Digital & Capital",
    summary: "SME IT enablement, 5-day flexible funding & CSI partnerships.",
    href: "/it-partnerships",
    accent: "#2C180B",
    surface: "#F5EFEA",
    image: "/images/hopndrop-office.jpg",
    imageAlt: "Old School IT Solutions and Flexible SME Funding",
  },
] as const;
