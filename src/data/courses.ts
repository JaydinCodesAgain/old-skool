export type CourseTrack =
  | "All Tracks"
  | "Business Dev"
  | "Agriculture (Old S Green)"
  | "Logistics (HOP n Drop)"
  | "Cleaning Operations"
  | "IT Basics";

export interface CourseModule {
  id: string;
  code: string;
  title: string;
  track: Exclude<CourseTrack, "All Tracks">;
  duration: string;
  entryLevel: string;
  includesPlacement: boolean;
  accentHex: string;
  summary: string;
  outcomes: string[];
  syllabus: string[];
  placementPartner: string;
}

export const COURSE_TRACKS: CourseTrack[] = [
  "All Tracks",
  "Business Dev",
  "Agriculture (Old S Green)",
  "Logistics (HOP n Drop)",
  "Cleaning Operations",
  "IT Basics",
];

export const COURSES: CourseModule[] = [
  {
    id: "bd-01",
    code: "BD-101",
    title: "Old-School Work Readiness & Professional Ethics",
    track: "Business Dev",
    duration: "2 Weeks",
    entryLevel: "Std 8 / Grade 10 Friendly",
    includesPlacement: true,
    accentHex: "#FE5000",
    summary:
      "Master punctuality, honest communication, personal accountability, and client-facing standards that make employers trust you on day one.",
    outcomes: [
      "Deliver reliable daily check-ins and task reporting",
      "Communicate clearly with supervisors and paying clients",
      "Build a practical work-readiness portfolio",
    ],
    syllabus: [
      "Week 1: Timekeeping, Integrity & Team Accountability",
      "Week 1: Practical Client Communication & Conflict Resolution",
      "Week 2: Safety First, Equipment Care & Quality Checklists",
      "Week 2: Supervised Live-Site Observation & Feedback",
    ],
    placementPartner: "All Old School Subsidiaries",
  },
  {
    id: "bd-02",
    code: "BD-102",
    title: "Practical Sales, Quoting & Customer Relationships",
    track: "Business Dev",
    duration: "3 Weeks",
    entryLevel: "Std 8 / Grade 10 Friendly",
    includesPlacement: true,
    accentHex: "#FE5000",
    summary:
      "Learn how small businesses win repeat customers — from understanding client needs and writing honest quotes to following up with care.",
    outcomes: [
      "Qualify local customer requests accurately",
      "Prepare clear, transparent service estimates",
      "Track leads and nurture repeat client bookings",
    ],
    syllabus: [
      "Module 1: Old-School Selling — Trust Before Tactics",
      "Module 2: Scoping Jobs & Pricing Without Guesswork",
      "Module 3: WhatsApp & Phone Etiquette for Business",
      "Module 4: Live Shadowing with Old School Business Dev Team",
    ],
    placementPartner: "Old School Business Development",
  },
  {
    id: "ag-01",
    code: "AG-201",
    title: "Garden Care, Pruning & Irrigation Fundamentals",
    track: "Agriculture (Old S Green)",
    duration: "4 Weeks",
    entryLevel: "Std 8 / Grade 10 Friendly",
    includesPlacement: true,
    accentHex: "#006747",
    summary:
      "Hands-on horticulture training covering lawn care, precision edging, plant health, soil fertilization, and water-wise irrigation maintenance.",
    outcomes: [
      "Operate brushcutters, mowers & trimmers safely",
      "Identify common garden plants, weeds & seasonal pruning cuts",
      "Diagnose and maintain residential irrigation zones",
    ],
    syllabus: [
      "Week 1: Tool Safety, Fuel Mixing & Machine Maintenance",
      "Week 2: Precision Lawn Cutting, Edging & Soil Care",
      "Week 3: Pruning, Hedge Shaping & Water-Wise Irrigation",
      "Week 4: Paid Field Placement with Old S Green Crews",
    ],
    placementPartner: "Old S Green",
  },
  {
    id: "ag-02",
    code: "AG-202",
    title: "Property Maintenance, Painting & Aluminium Basics",
    track: "Agriculture (Old S Green)",
    duration: "4 Weeks",
    entryLevel: "Std 8 / Grade 10 Friendly",
    includesPlacement: true,
    accentHex: "#006747",
    summary:
      "Practical home maintenance skills including surface prep, exterior/interior painting, gutter & fascia repairs, and assisting on aluminium installations.",
    outcomes: [
      "Prepare surfaces and execute clean paint finishes",
      "Perform safe ladder work for gutter and fascia repairs",
      "Assist master technicians with doors, gates & drywall",
    ],
    syllabus: [
      "Week 1: Surface Preparation, Patching & Painting Technique",
      "Week 2: Gutter Clearing, Fascia Repairs & Weatherproofing",
      "Week 3: Drywall Partitioning & Hardware Fitting Basics",
      "Week 4: Live Residential Maintenance Site Rotation",
    ],
    placementPartner: "Old S Green Maintenance Division",
  },
  {
    id: "lg-01",
    code: "LG-301",
    title: "Safe Loading, Packing & Fleet Operations",
    track: "Logistics (HOP n Drop)",
    duration: "3 Weeks",
    entryLevel: "Std 8 / Grade 10 Friendly",
    includesPlacement: true,
    accentHex: "#FE5000",
    summary:
      "Train on damage-free furniture & office equipment packing, load balancing, strapping, inventory checklists, and customer sign-off protocols.",
    outcomes: [
      "Wrap and secure fragile office & household items",
      "Balance vehicle loads safely for urban transit",
      "Complete digital proof-of-delivery handovers",
    ],
    syllabus: [
      "Week 1: Ergonomics, Safe Lifting & Protective Wrapping",
      "Week 2: Load Distribution, Ratchet Strapping & Vehicle Checks",
      "Week 3: Supervised Commercial & Residential Moves",
    ],
    placementPartner: "Hop & Drop Logistics",
  },
  {
    id: "lg-02",
    code: "LG-302",
    title: "Route Planning, Dispatch & Local Supply Logistics",
    track: "Logistics (HOP n Drop)",
    duration: "3 Weeks",
    entryLevel: "Std 8 / Grade 10 Friendly",
    includesPlacement: true,
    accentHex: "#FE5000",
    summary:
      "Step into logistics coordination: scheduling multi-drop routes, managing delivery windows, tracking fuel efficiency, and updating clients proactively.",
    outcomes: [
      "Build efficient Cape Town multi-stop delivery schedules",
      "Coordinate drivers, loading teams & warehouse handoffs",
      "Handle schedule changes calmly with transparent client comms",
    ],
    syllabus: [
      "Week 1: Route Mapping & Time-Window Scheduling",
      "Week 2: Stock Manifests, Invoicing & Proof-of-Delivery",
      "Week 3: Live Dispatch Desk Shadowing at Hop & Drop",
    ],
    placementPartner: "Hop & Drop Logistics",
  },
  {
    id: "cl-01",
    code: "CL-401",
    title: "Garage Clear-Outs, Sorting & Deep Cleaning",
    track: "Cleaning Operations",
    duration: "2 Weeks",
    entryLevel: "Std 8 / Grade 10 Friendly",
    includesPlacement: true,
    accentHex: "#653819",
    summary:
      "Master systematic garage clearing, safe chemical degreasing, item categorization (keep, donate, recycle, dispose), and spotless floor restoration.",
    outcomes: [
      "Execute systematic 4-zone clear-outs rapidly",
      "Use industrial degreasers and pressure washers safely",
      "Identify reusable furniture & appliances for refurbishment",
    ],
    syllabus: [
      "Week 1: PPE, Safe Lifting & The Reuse/Refurbish/Repurpose Sort",
      "Week 2: Oil-Stain Removal, Deep Wash & Live GCWR Placement",
    ],
    placementPartner: "Old School GCWR",
  },
  {
    id: "cl-02",
    code: "CL-402",
    title: "Waste Recycling, eWaste & Site Clearing Operations",
    track: "Cleaning Operations",
    duration: "3 Weeks",
    entryLevel: "Std 8 / Grade 10 Friendly",
    includesPlacement: true,
    accentHex: "#0A875F",
    summary:
      "Learn compliant non-building rubble removal, recycling stream separation, safe eWaste handling, and commercial yard clearance workflows.",
    outcomes: [
      "Separate recyclables, green waste, and eWaste cleanly",
      "Follow municipal disposal and drop-off compliance rules",
      "Lead safe, tidy commercial yard and site clean-ups",
    ],
    syllabus: [
      "Week 1: Waste Streams, eWaste Hazards & Sorting Standards",
      "Week 2: Site Safety, Loading Ratios & Municipal Drop-Offs",
      "Week 3: Field Placement with GCWR Site Clearing Crew",
    ],
    placementPartner: "Old School GCWR",
  },
  {
    id: "it-01",
    code: "IT-501",
    title: "Digital Workplace, Cloud Tools & SME IT Basics",
    track: "IT Basics",
    duration: "4 Weeks",
    entryLevel: "Std 8 / Grade 10 Friendly",
    includesPlacement: true,
    accentHex: "#653819",
    summary:
      "Build practical digital fluency: spreadsheets, cloud workspaces, WhatsApp Business workflows, basic troubleshooting, and digital job logging.",
    outcomes: [
      "Manage cloud documents, spreadsheets & client trackers",
      "Troubleshoot common office devices, Wi-Fi & email setups",
      "Support SME teams with clean digital admin workflows",
    ],
    syllabus: [
      "Week 1: Computer Fundamentals, Email & Cloud File Systems",
      "Week 2: Spreadsheets for Quoting, Schedules & Tracking",
      "Week 3: Basic Hardware/Network Support & Security Hygiene",
      "Week 4: Practical Digital Support Project with Old School IT",
    ],
    placementPartner: "Old School IT & Partner SMEs",
  },
];
