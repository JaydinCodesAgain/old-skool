export interface ReachStep {
  letter: "R" | "E" | "A" | "C" | "H";
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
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
      "Sourcing driven youth and community talent from Std 8 / Grade 10 upwards directly from the neighbourhoods we serve.",
    details: [
      "Prioritising unemployed or under-skilled local youth",
      "Creating accessible entry points close to home",
      "Removing traditional barriers to first-time workforce entry",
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
      "Structured, practical business & trade education with zero fluff — our primary engine for lasting capability.",
    details: [
      "Job-specific hands-on training across 5 career tracks",
      "Work readiness, client service & old-school professionalism",
      "Health, safety, accountability & digital literacy basics",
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
      "Direct on-the-job placement inside active group subsidiaries — Old S Green, Hop & Drop, GCWR, and IT teams.",
    details: [
      "Training applied immediately on real, paid client projects",
      "Active field supervision, mentorship, and honest feedback",
      "Real client expectations, deadlines, and craftsmanship standards",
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
      "Turning practical capability into dignified, reliable income, repeat work, and long-term career pathways.",
    details: [
      "Fair, transparent compensation for work completed",
      "Ongoing opportunities across growing subsidiary contracts",
      "Pathways to permanent employment or independent enterprise",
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
      "Strengthening local neighbourhoods through dependable services, peer mentorship, and recycled community wealth.",
    details: [
      "Families and neighbourhoods benefit from stable local earning",
      "Experienced graduates mentor the next cohort of learners",
      "A lasting culture of pride, workmanship, and responsibility",
    ],
    impactLine: "Communities strengthened sustainably from within.",
    accent: "brown",
  },
];
