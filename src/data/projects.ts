export type Category =
  | "Web Development"
  | "Web Design"
  | "App Development"
  | "Backend Systems";

export interface ProjectTimelineItem {
  week: number;
  work: string;
}

export interface Project {
  slug: string;
  name: string;
  sector: string;
  categories: Category[];
  featured: boolean;
  summary: string;
  problem: string;
  built: [string, string, string];
  stack: string[];
  timeline: [
    ProjectTimelineItem,
    ProjectTimelineItem,
    ProjectTimelineItem,
    ProjectTimelineItem,
  ];
  result: string;
}

export const RESULT_NOTE =
  "Illustrative case study written for this assignment. Outcomes are samples, not client data.";

export const projects: Project[] = [
  {
    slug: "bayside-sports",
    name: "Bayside Sports",
    sector: "Retail",
    categories: ["Web Development", "Web Design"],
    featured: true,
    summary:
      "Multi-sport equipment storefront with fast category filtering and clear size guides.",
    problem:
      "Shoppers struggled to compare gear across sports on mobile due to cluttered navigation and slow catalog pages.",
    built: [
      "Faceted catalog with instant sport and size filtering",
      "Streamlined cart drawer and guest checkout flow",
      "Responsive product detail pages with spec tables",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
    timeline: [
      { week: 1, work: "Catalog taxonomy, wireframes, and checkout flow" },
      { week: 2, work: "Product grid, filters, and detail templates" },
      { week: 3, work: "Cart state, Stripe checkout, and order webhooks" },
      { week: 4, work: "Mobile QA, accessibility pass, and launch" },
    ],
    result:
      "Delivered a cohesive storefront where shoppers can filter gear and complete checkout without page reloads.",
  },
  {
    slug: "gym-website",
    name: "Gym Website",
    sector: "Fitness",
    categories: ["Web Design", "Web Development"],
    featured: true,
    summary:
      "Membership showcase and live class booking portal for a local training studio.",
    problem:
      "Prospective members had to call or message to check class availability and compare membership tiers.",
    built: [
      "Interactive weekly class schedule with spot indicators",
      "Side-by-side membership tier comparison",
      "Self-service trial pass booking form",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "PostgreSQL"],
    timeline: [
      { week: 1, work: "Content hierarchy and booking data model" },
      { week: 2, work: "Landing pages, tier cards, and schedule UI" },
      { week: 3, work: "Booking API, conflict checks, and confirmations" },
      { week: 4, work: "Performance tuning and production handover" },
    ],
    result:
      "Replaced manual phone bookings with a clear online schedule and self-serve trial registration.",
  },
  {
    slug: "netwealth-india",
    name: "NetWealth India",
    sector: "Finance",
    categories: ["Web Development", "Web Design"],
    featured: true,
    summary:
      "Editorial finance platform presenting advisory services, calculators, and onboarding.",
    problem:
      "Complex wealth services were buried in dense PDFs, making it hard for new visitors to understand next steps.",
    built: [
      "Structured service pages with plain-language summaries",
      "Interactive goal and SIP projection calculator",
      "Guided consultation intake form",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    timeline: [
      { week: 1, work: "Information architecture and compliance review" },
      { week: 2, work: "Design system and core service templates" },
      { week: 3, work: "Interactive calculators and intake validation" },
      { week: 4, work: "SEO metadata, contrast audit, and launch" },
    ],
    result:
      "Established a trustworthy digital presence that guides visitors from service discovery to consultation.",
  },
  {
    slug: "aarohan",
    name: "Aarohan",
    sector: "Education",
    categories: ["Web Design"],
    featured: true,
    summary:
      "Accessible learning program site designed for students, parents, and mentors.",
    problem:
      "Program details and admissions dates were scattered across pages with inconsistent typography and contrast.",
    built: [
      "High-contrast editorial design system",
      "Clear curriculum breakdown by cohort",
      "Accessible admissions timeline and FAQ",
    ],
    stack: ["Figma", "Next.js", "Tailwind CSS"],
    timeline: [
      { week: 1, work: "Audience research and content structure" },
      { week: 2, work: "Typography scale, color tokens, and layouts" },
      { week: 3, work: "Component build and responsive refinement" },
      { week: 4, work: "Accessibility verification and handover" },
    ],
    result:
      "Unified the program identity into a calm, readable site that works cleanly on low-bandwidth mobile devices.",
  },
  {
    slug: "student-dashboard",
    name: "Student Dashboard",
    sector: "Education",
    categories: ["Web Design", "App Development"],
    featured: true,
    summary:
      "Unified student portal for tracking coursework, deadlines, and mentor feedback.",
    problem:
      "Students switched between spreadsheets and chat threads to find upcoming assignments and grades.",
    built: [
      "Single-screen overview of upcoming deadlines",
      "Course progress cards with module status",
      "Notification feed for mentor feedback",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    timeline: [
      { week: 1, work: "Student workflow mapping and schema design" },
      { week: 2, work: "Dashboard layout and reusable card primitives" },
      { week: 3, work: "Assignment state, filters, and feedback API" },
      { week: 4, work: "Keyboard navigation polish and deployment" },
    ],
    result:
      "Consolidated daily study tasks into one predictable workspace with clear visual priority.",
  },
  {
    slug: "gamers-tech-republic",
    name: "Gamers Tech Republic",
    sector: "Esports",
    categories: ["Web Development", "App Development"],
    featured: false,
    summary:
      "Esports cafe booking platform paired with a custom PC build configurator.",
    problem:
      "Players could not reserve specific rig tiers in advance or preview compatible custom PC parts.",
    built: [
      "Seat and rig-tier reservation calendar",
      "Step-by-step PC configurator with compatibility checks",
      "Tournament schedule and registration view",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    timeline: [
      { week: 1, work: "Rig inventory model and configurator rules" },
      { week: 2, work: "Booking grid and configurator interface" },
      { week: 3, work: "Reservation locking and admin schedule view" },
      { week: 4, work: "Load checks and production release" },
    ],
    result:
      "Gave players a direct way to book rigs and plan custom builds online before visiting the venue.",
  },
  {
    slug: "emergentos",
    name: "EmergentOS",
    sector: "FinTech",
    categories: ["Backend Systems", "Web Development"],
    featured: false,
    summary:
      "Operations platform helping financial advisors manage client onboarding and reviews.",
    problem:
      "Advisory teams relied on manual checklists and email threads to track document collection.",
    built: [
      "Role-based workspace for advisors and operations staff",
      "Automated onboarding checklist with audit trail",
      "Structured client review and task queue",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "Next.js"],
    timeline: [
      { week: 1, work: "Domain modeling, RBAC rules, and API spec" },
      { week: 2, work: "Core backend services and advisor dashboard" },
      { week: 3, work: "Audit logging, document states, and tests" },
      { week: 4, work: "Security review and deployment handover" },
    ],
    result:
      "Provided a structured operational backbone with clear ownership and traceable client workflows.",
  },
  {
    slug: "blingxbeyond",
    name: "BlingxBeyond",
    sector: "Jewellery",
    categories: ["Web Design", "Web Development"],
    featured: false,
    summary:
      "Editorial jewellery storefront highlighting craftsmanship, collections, and custom orders.",
    problem:
      "Generic templates flattened product presentation and lacked a clear path for bespoke inquiries.",
    built: [
      "Collection-led storefront with clean product cards",
      "Material and sizing guide alongside each piece",
      "Custom order inquiry flow for bespoke requests",
    ],
    stack: ["Next.js", "Tailwind CSS", "TypeScript", "Razorpay"],
    timeline: [
      { week: 1, work: "Brand direction and collection architecture" },
      { week: 2, work: "Storefront templates and custom inquiry UI" },
      { week: 3, work: "Cart, payment integration, and order emails" },
      { week: 4, work: "Cross-browser QA and launch" },
    ],
    result:
      "Delivered a refined storefront that balances everyday shopping with bespoke order inquiries.",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const categoriesInUse: Category[] = Array.from(
  new Set(projects.flatMap((project) => project.categories))
);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
