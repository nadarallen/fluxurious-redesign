import { SPRINT_WEEKS } from "@/data/site";

export interface AboutStat {
  value: string;
  label: string;
  detail: string;
}

export const aboutStats: AboutStat[] = [
  {
    value: `${SPRINT_WEEKS} weeks`,
    label: "Kickoff to launch",
    detail: "One fixed sprint from first brief to a live production release.",
  },
  {
    value: "4 demos",
    label: "One every week",
    detail: "Working software reviewed together every Friday, never a slide deck.",
  },
  {
    value: "1 lead",
    label: "Brief to handover",
    detail: "The same lead engineer stays with your product from day one to launch.",
  },
  {
    value: "100%",
    label: "Full ownership",
    detail: "All source code, design files, and deployment docs handed over to you.",
  },
];

export const storyParagraphs: string[] = [
  "We started after watching small teams wait months just to see a working first version of their product. Long discovery phases and shifting scopes burned budgets before users could test anything.",
  "So we chose one fixed rhythm: four weeks, one clear scope, and a live demo every week. Every decision is made to get real software in front of real people without the usual agency drag.",
  "Today, founders and lean product teams come to us when they need a focused partner to design, build, and ship a complete product they can own and grow from day one.",
];

export interface NotDoingItem {
  title: string;
  detail: string;
}

export const notDoing: NotDoingItem[] = [
  {
    title: "Open-ended timelines",
    detail: "Every sprint has a fixed four-week boundary and a clear launch target.",
  },
  {
    title: "Hidden handoffs",
    detail: "You work directly with the people designing and writing your product.",
  },
  {
    title: "Locked-in code",
    detail: "We use standard tools and hand over clean repositories with zero proprietary ties.",
  },
];

export type ValueIconKey = "clarity" | "craft" | "speed" | "ownership";

export interface ValueItem {
  icon: ValueIconKey;
  title: string;
  description: string;
}

export const values: ValueItem[] = [
  {
    icon: "clarity",
    title: "Written clarity",
    description: "We lock routes, data models, and acceptance criteria in writing before writing feature code.",
  },
  {
    icon: "craft",
    title: "Accessible craft",
    description: "Every interface is built keyboard-first, mobile-first, and checked for high contrast.",
  },
  {
    icon: "speed",
    title: "Steady pace",
    description: "Weekly staging previews keep feedback concrete and prevent last-minute surprises.",
  },
  {
    icon: "ownership",
    title: "Clean handover",
    description: "You leave with passing checks, documented setup, and full control of your repository.",
  },
];

export type PortraitKind = "lead" | "designer" | "engineer" | "quality";

export interface TeamMember {
  role: string;
  summary: string;
  portrait: PortraitKind;
  sprint: string;
}

export const teamMembers: TeamMember[] = [
  {
    role: "Founder and lead engineer",
    summary: "Scopes the four-week sprint, architects the system, and leads your weekly demos.",
    portrait: "lead",
    sprint: "In week 1 to 4 they guard the scope, review every change and run your weekly demo.",
  },
  {
    role: "Product designer",
    summary: "Turns rough ideas into clear user flows, design tokens, and responsive screens.",
    portrait: "designer",
    sprint: "In week 1 to 4 they map the flows, draw the screens and refine them against the real build.",
  },
  {
    role: "Full-stack engineer",
    summary: "Builds the frontend, APIs, and database layer with strict types and tests.",
    portrait: "engineer",
    sprint: "In week 1 to 4 they model the data, ship the features and keep staging up to date.",
  },
  {
    role: "QA and delivery",
    summary: "Verifies accessibility, mobile layouts, and deployment checks before launch.",
    portrait: "quality",
    sprint: "In week 1 to 4 they test each preview on real screen sizes and prepare the release.",
  },
];

/** What the client reviews at the end of each sprint week, in order. */
export const weekReviews: string[] = [
  "the written scope, route map and data model, ready for your sign-off.",
  "the main screens working on a staging link you can open on your phone.",
  "sign-in, payments and real data working end to end.",
  "the live release, the repository and the handover notes.",
];
