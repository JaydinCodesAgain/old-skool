export interface ReachStep {
  letter: "R" | "E" | "A" | "C" | "H";
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  body: string;
  details: string[];
  impactLine: string;
  spotlight?: boolean;
  accent: "orange" | "green" | "brown";
}

export const REACH_STEPS: ReachStep[] = [
  {
    letter: "R",
    number: "01",
    title: "Recruit Locally",
    shortTitle: "Recruit Locally",
    summary:
      "Opening opportunities for local people, especially unemployed and under-skilled community members.",
    body:
      "Opportunity should not require a university degree, an expensive commute, or a polished CV just to get started. We recruit directly from local communities, focusing on character, reliability, and willingness to learn.",
    details: [
      "Prospective Academy learners can enquire about entry requirements",
      "Enquire through our online forms or WhatsApp",
      "Parent or guardian involvement and consent required for minor applicants",
      "Priority given to unemployed or under-skilled local people",
    ],
    impactLine: "Opportunity starts right where people live.",
    accent: "brown",
  },
  {
    letter: "E",
    number: "02",
    title: "Equip with Skills",
    shortTitle: "Equip / Education",
    summary:
      "Hands-on business, trade, and digital training built around real tools, real client standards, and everyday commercial discipline.",
    body:
      "Inside the Old School Business Development Academy, learners build transferable skills across five practical tracks: Business Development, Agriculture & Home Maintenance, Logistics & Moving, Cleaning & Recycling Operations, and IT Basics.",
    details: [
      "Work-readiness foundations: punctuality, integrity, safety, and clear client communication",
      "Discuss available practical training modules and schedules with the Academy",
      "Commercial fundamentals including job scoping, quoting discipline, and admin trackers",
      "Guided by experienced mentors who hold learners to genuine workplace standards",
    ],
    impactLine: "Transferable skills built for real workplaces.",
    spotlight: true,
    accent: "orange",
  },
  {
    letter: "A",
    number: "03",
    title: "Activate through Real Work",
    shortTitle: "Activate Work",
    summary:
      "Connecting practical learning with real work and appropriate supervision.",
    body:
      "The aim is to connect skills development with real work through Old School Greenery, Hop & Drop, GCWR and business support. Availability, eligibility and supervision need to be agreed before any placement.",
    details: [
      "Potential field experience across garden maintenance, moving and site clearing",
      "Real client expectations, deadlines, safety checklists, and clean job handovers",
      "Active field supervision with direct feedback on workmanship and reliability",
      "Placements aligned with attendance, assessment readiness, and active project schedules",
    ],
    impactLine: "Confidence earned through real-world execution.",
    accent: "green",
  },
  {
    letter: "C",
    number: "04",
    title: "Create Sustainable Earning",
    shortTitle: "Sustainable Earning",
    summary:
      "Turning proven workplace capability into dignified earning, real references, and long-term career or enterprise pathways.",
    body:
      "Lasting dignity comes from earning fairly for valuable work rather than one-off charity. As learners demonstrate consistency on live projects, practical capability opens doors to repeat contract work, senior crew roles, or independent micro-enterprises.",
    details: [
      "Discuss earning opportunities and compensation arrangements before starting work",
      "Practical track record and verifiable workplace references for future employers",
      "Potential progression towards specialist or team leadership roles",
      "Commercial grounding for graduates who go on to run their own local businesses",
    ],
    impactLine: "Dignity and income that strengthens whole households.",
    accent: "green",
  },
  {
    letter: "H",
    number: "05",
    title: "Hand Value Back",
    shortTitle: "Hand Value Back",
    summary:
      "Strengthening local neighbourhoods through dependable services, peer mentorship, and recycled community opportunity.",
    body:
      "The aim is for people who develop practical skills to share what they learn, help others progress and strengthen their communities.",
    details: [
      "Encourage experienced participants to mentor others",
      "Aim to strengthen households and local neighbourhoods through sustainable earning",
      "Commercial services aim to support practical skills development and community opportunity",
      "Builds a lasting culture of pride, craftsmanship, and shared accountability",
    ],
    impactLine: "Communities strengthened sustainably from within.",
    accent: "brown",
  },
];
