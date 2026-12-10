// Based on the Old School Brand Strategy (1 October 2022), pp. 3–12.
// Confirm current service scope with the owner before publishing.
export const BUSINESS_OFFERINGS = [
  { title: "Business analysis & strategy", description: "Understand where your business stands, identify obstacles and put a practical growth plan in place." },
  { title: "Planning & goal setting", description: "Turn ideas into clear priorities, achievable goals and a plan you can follow." },
  { title: "Sales development", description: "Discuss sales strategy, sales training and consulting to build a more consistent approach to winning work." },
  { title: "Client relationships", description: "Strengthen the way you communicate with customers, follow up and build lasting relationships." },
  { title: "Branding & marketing", description: "Explore clearer positioning, awareness and ways to reach the right customers." },
  { title: "Business resources", description: "Discuss the tools, financial resources and specialist support your business may need." },
] as const;

export const BRAND_VALUES = [
  { title: "Integrity", description: "Be truthful and do business honestly." },
  { title: "Competence", description: "Take pride in professional, dependable work." },
  { title: "Care", description: "Treat people with sincerity and respect." },
  { title: "Approachability", description: "Be friendly, helpful and easy to talk to." },
  { title: "Spirit", description: "Meet challenges with energy and creative thinking." },
] as const;
