export const SITE_CONFIG = {
  brandName: "Old School Business Development & Academy",
  shortName: "Old School",
  tagline: "Traditional values with modern creative thinking.",
  ethos:
    "Professional, never rigid; traditional in our dealings, never boring in our approach.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.old-school.co.za",
  homeHeroPhoto: {
    src: "/images/greenery-team.jpg",
    alt: "Two people pruning a garden and doing exterior maintenance at a home",
    mobilePosition: "90% 50%",
    desktopPosition: "50% 59%",
  },
  // Editable client contact config — update email/phone here to propagate site-wide
  contact: {
    founderName: "Charles Carstens",
    founderTitle: "Founder & Business Development Expert",
    phoneDisplay: "082 595 8175",
    phoneHref: "tel:+27825958175",
    whatsappNumber: "27825958175",
    whatsappHref:
      "https://wa.me/27825958175?text=Hi%20Charles%2C%20I%27d%20like%20to%20find%20out%20more%20about%20Old%20School%20Business%20Development%20%26%20Academy.",
    email: "info@oldschoolbd.co.za",
    directEmail: "charles@old-school.co.za",
    hopDropEmail: "hop&drop@old-school.co.za",
    location: "Cape Town & Western Cape, South Africa",
    hours: "Mon – Fri: 07:30 – 17:30 | Sat: 08:00 – 13:00",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/subsidiaries" },
    { label: "Business Support", href: "/it-partnerships" },
    { label: "Academy", href: "/academy" },
    { label: "R.E.A.C.H.", href: "/reach" },
    { label: "Our Work", href: "/experience" },
    { label: "Contact", href: "/contact" },
  ],
  footerColumns: {
    academy: [
      { label: "Business Dev Academy", href: "/academy" },
      { label: "R.E.A.C.H. Programme", href: "/reach" },
      { label: "Course Platform Hub", href: "/courses" },
      { label: "Learner Application (Gr 10+)", href: "/academy#apply" },
    ],
    subsidiaries: [
      { label: "All Operating Divisions", href: "/subsidiaries" },
      { label: "Old S Green (Greenery & Home)", href: "/services/old-s-green" },
      { label: "HOP n Drop (Logistics & Moves)", href: "/services/hop-n-drop" },
      { label: "Garage Cleaning (GCWR)", href: "/services/gcwr" },
      { label: "Waste Cleaning & Recycling", href: "/services/waste-recycling" },
      { label: "Request a Service Quote", href: "/subsidiaries#quote" },
    ],
    partners: [
      { label: "Business Support, IT & Funding", href: "/it-partnerships" },
      { label: "Our Work & Track Record", href: "/experience" },
      { label: "RLabs & SOAR/SOAK Collaborations", href: "/experience#partners" },
      { label: "Work With Old School", href: "/contact" },
    ],
  },
  verifiedFacts: [
    {
      figure: "04",
      label: "Active Operating Service Pillars",
      detail: "Old S Green, HOP n Drop, Garage Cleaning & Waste Recycling",
    },
    {
      figure: "05",
      label: "R.E.A.C.H. Empowerment Stages",
      detail: "Recruit, Equip, Activate, Create Earning & Hand Value Back",
    },
    {
      figure: "Gr 10+",
      label: "Accessible Academy Entry Point",
      detail: "Structured practical training open from Grade 10 upwards",
    },
    {
      figure: "5-Day",
      label: "Cashflow-First Repayment Cycles",
      detail: "Mon–Fri SME funding structures protecting weekend trade",
    },
  ],
  coreValues: [
    "Be Truthful and serve with Integrity",
    "Always be Professional & Competent",
    "Be Sincere and always Caring",
    "Be Approachable & Friendly",
    "Be Highly Spirited & ready for challenges",
  ],
} as const;
