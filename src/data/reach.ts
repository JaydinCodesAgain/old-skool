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
      "Opening real starting doors for driven Cape Town youth from Grade 10 upwards, right in the neighbourhoods we serve.",
    body:
      "Opportunity should not require a university degree, an expensive commute, or a polished CV just to get started. We recruit directly from local communities, focusing on character, reliability, and willingness to learn.",
    details: [
      "Open to motivated learners from Grade 10, Grade 11, Matric, and post-school youth",
      "Simple onboarding via online application or WhatsApp with zero red tape",
      "Parent or guardian involvement and verified consent for applicants under 18",
      "Priority given to unemployed or under-skilled local youth ready to show up",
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
      "Practical modules spanning 2 to 4 weeks across workshops and digital check-ins",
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
      "Moving directly from training into supervised real-world experience inside Old School's active Cape Town operating crews.",
    body:
      "Because Old School runs live operating divisions, learners do not wait around for hypothetical internships. Eligible learners step onto real client sites alongside seasoned supervisors inside Old S Green, HOP n Drop, Old School GCWR, and SME IT teams.",
    details: [
      "Hands-on field exposure across garden & property maintenance, insured moves, and site clearing",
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
      "Transparent compensation tied directly to real work completed on site",
      "Practical track record and verifiable workplace references for future employers",
      "Clear growth progression from trainee operator to team lead or specialist",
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
      "The journey does not end with one paycheck. Graduates who grow through Old School step up as field mentors and crew leaders guiding the next incoming cohort, while commercial revenue helps sustain future training intakes.",
    details: [
      "Experienced operators mentor incoming Grade 10+ recruits on live Cape Town sites",
      "Stable household earnings circulate directly back into local neighbourhoods",
      "Every commercial service booking fuels practical training for the next wave of learners",
      "Builds a lasting culture of pride, craftsmanship, and shared accountability",
    ],
    impactLine: "Communities strengthened sustainably from within.",
    accent: "brown",
  },
];
