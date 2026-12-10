export type SubsidiaryId = "greenery" | "hopndrop" | "garage" | "waste";

// Public brand grouping; service IDs and form values stay backwards compatible.
export const SERVICE_BRANDS = [
  { name: "Old School Greenery & Maintenance", ids: ["greenery"] },
  { name: "Hop & Drop", ids: ["hopndrop"] },
  { name: "Old School GCWR", ids: ["garage", "waste"] },
] as const satisfies readonly { name: string; ids: readonly SubsidiaryId[] }[];

export interface SubsidiaryInfo {
  id: SubsidiaryId;
  name: string;
  shortName: string;
  logoVariant: "greenery" | "hopndrop" | "cleaning";
  tagline: string;
  oneLiner: string;
  description: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  badgeText: string;
  services: {
    groupTitle?: string;
    items: string[];
  }[];
  highlights: string[];
  contactEmail?: string;
  image: string;
  imageAlt: string;
}

export const SUBSIDIARIES: SubsidiaryInfo[] = [
  {
    id: "greenery",
    name: "Old School Greenery & Maintenance",
    shortName: "Old School Greenery",
    logoVariant: "greenery",
    tagline: "Nature's Balance, Crafted with Care",
    oneLiner: "Agriculture, year-round garden care & full home maintenance.",
    description:
      "A beautiful garden and well-kept home shouldn't be hard work. Our Old School Greenery teams keep residential and commercial properties neat, healthy, and maintained year-round — from lawn care and tree felling to custom aluminium doors, painting, and carports.",
    accentColor: "#006747",
    accentBg: "#E6F2EE",
    accentBorder: "#006747",
    badgeText: "Greenery & Home Maintenance",
    services: [
      {
        groupTitle: "OS Greenery Services",
        items: [
          "Lawn / grass cutting & precision edging",
          "Seasonal clean-ups, pruning & plant care",
          "Tree felling & hedge trimming",
          "Irrigation, fertilisation & soil maintenance",
          "Path & driveway clearing and de-weeding",
          "Garage & yard tidying",
        ],
      },
      {
        groupTitle: "Home Maintenance Services",
        items: [
          "Interior & exterior painting and general maintenance",
          "Customised aluminium windows & doors",
          "Carports & custom security gates",
          "Drywall & interior partitioning",
          "Gutter cleaning & fascia board repairs",
        ],
      },
    ],
    highlights: [
      "Reliable recurring maintenance schedules",
      "Trained local teams under experienced supervision",
      "Supports Old School’s R.E.A.C.H. community development aims",
    ],
    image: "/images/greenery-team.jpg",
    imageAlt: "Old School Greenery & Maintenance team caring for a residential garden and home",
  },
  {
    id: "hopndrop",
    name: "Hop & Drop Logistics & Movers",
    shortName: "Hop & Drop",
    logoVariant: "hopndrop",
    tagline: "Fast, Friendly, Reliable Movers — Make Your Move",
    oneLiner: "Fast, dependable local delivery, office moves & fleet logistics.",
    description:
      "Moving made easy, the Old School way. Whether you're relocating an office, scheduling commercial supply deliveries, or moving home across Cape Town, Hop & Drop delivers careful handling, transparent pricing, and punctual fleet execution.",
    accentColor: "#FE5000",
    accentBg: "#FFF1EA",
    accentBorder: "#FE5000",
    badgeText: "Delivery & Logistics",
    services: [
      {
        groupTitle: "Commercial & Business Moves",
        items: [
          "Office relocations & workstation moves",
          "Commercial equipment & stock delivery",
          "Scheduled B2B supply logistics",
          "Fully insured, dependable fleet execution",
        ],
      },
      {
        groupTitle: "Residential & Local Delivery",
        items: [
          "Stress-free home & apartment moves",
          "Careful handling & protective loading",
          "Local parcel, furniture & appliance drops",
          "Affordable, transparent upfront pricing",
        ],
      },
    ],
    highlights: [
      "Fully insured and trustworthy local crews",
      "Punctual scheduling with real-time WhatsApp updates",
      "Honesty, consistency, and old-school craftsmanship",
    ],
    contactEmail: "hop&drop@old-school.co.za",
    image: "/images/hopndrop-team.jpg",
    imageAlt: "Friendly Hop & Drop moving and commercial logistics experience",
  },
  {
    id: "garage",
    name: "Old School GCWR — Garage Cleaning",
    shortName: "Garage Cleaning",
    logoVariant: "cleaning",
    tagline: "Reuse, Refurbish, Repurpose",
    oneLiner: "Deep residential & commercial garage clearing and organisation.",
    description:
      "Reclaim your garage space without lifting a finger. Our Old School GCWR crew clears out years of clutter, deep-cleans floors and walls, sorts salvageable items responsibly, and ensures unwanted goods get a second chance through charitable refurbishment.",
    accentColor: "#653819",
    accentBg: "#F5EFEA",
    accentBorder: "#653819",
    badgeText: "Garage Clear-Outs",
    services: [
      {
        groupTitle: "Garage Clearing & Deep Cleaning",
        items: [
          "Full residential & commercial garage clear-outs",
          "Sorting, bagging & organised item separation",
          "Deep floor degreasing, sweeping & wall wash-down",
          "Charitable donation of re-usable appliances & furniture",
        ],
      },
    ],
    highlights: [
      "Responsible sorting — Reuse, Refurbish, Repurpose",
      "Unwanted usable items diverted to community upliftment",
      "Spotless handover ready for parking or workspace use",
    ],
    image: "/images/gcwr-team.jpg",
    imageAlt: "Old School GCWR crew clearing and organising a residential garage",
  },
  {
    id: "waste",
    name: "Old School GCWR — Waste & Recycling",
    shortName: "Waste & Recycling",
    logoVariant: "cleaning",
    tagline: "Structured Waste Removal & Responsible Site Clearing",
    oneLiner: "Structured waste removal, eWaste & commercial site clearing.",
    description:
      "Dependable, compliant waste and non-building rubble removal for homes, estates, and commercial sites. We separate recyclables and eWaste responsibly so sites are left spotless while reducing landfill footprint.",
    accentColor: "#0A875F",
    accentBg: "#E6F2EE",
    accentBorder: "#0A875F",
    badgeText: "Waste & Site Clearing",
    services: [
      {
        groupTitle: "Waste Removal & Site Services",
        items: [
          "Yard & overgrown plot clearing",
          "Waste & non-building rubble removal",
          "Responsible eWaste collection & recycling",
          "Commercial & light-industrial site clean-ups",
          "Sorting & recycling stream separation",
        ],
      },
    ],
    highlights: [
      "Eco-conscious recycling & eWaste disposal pathways",
      "Fast turnaround for landlords, SMEs & homeowners",
      "Supervised uniformed crews with full accountability",
    ],
    image: "/images/gcwr-team.jpg",
    imageAlt: "Old School GCWR team loading sorted waste and recycling onto a fleet truck",
  },
];

export interface ServiceScopeExample {
  id: string;
  subsidiaryId: SubsidiaryId;
  subsidiary: string;
  region: string;
  title: string;
  scopeSummary: string;
  ecosystemLink: string;
  accent: "green" | "orange" | "brown";
}

export const SERVICE_SCOPE_EXAMPLES: ServiceScopeExample[] = [
  {
    id: "scope-greenery",
    subsidiaryId: "greenery",
    subsidiary: "Old S Green",
    region: "Cape Town & Western Cape",
    title: "Year-Round Garden Care & Property Maintenance",
    scopeSummary:
      "Recurring lawn & hedge maintenance, tree felling, irrigation upkeep, gutter & fascia repairs, painting, carports, and custom aluminium fittings handled by one supervised team.",
    ecosystemLink: "Live field placement for R.E.A.C.H. horticulture & maintenance trainees",
    accent: "green",
  },
  {
    id: "scope-hopndrop",
    subsidiaryId: "hopndrop",
    subsidiary: "Hop & Drop",
    region: "Cape Town & Surrounds",
    title: "Insured Office Relocations, B2B Drops & Home Moves",
    scopeSummary:
      "Protected wrapping, balanced fleet loading, punctual transit, and room-by-room placement for commercial offices, local business supply routes, and residential moves.",
    ecosystemLink: "Hands-on logistics & dispatch experience for Academy learners",
    accent: "orange",
  },
  {
    id: "scope-gcwr",
    subsidiaryId: "garage",
    subsidiary: "Old School GCWR",
    region: "Cape Town & Western Cape",
    title: "Garage Clear-Outs, Deep Cleaning & Responsible Recycling",
    scopeSummary:
      "Systematic 4-zone garage clearing, floor degreasing, non-building rubble removal, eWaste separation, and charitable refurbishment of usable appliances and furniture.",
    ecosystemLink: "Guided by Reuse, Refurbish, Repurpose with community upliftment",
    accent: "brown",
  },
];
