export const SPRINT_WEEKS = 4;

export const contact = {
  phone: { label: "+91 8591903004", href: "tel:+918591903004" },
  email: {
    label: "fluxurioustech@gmail.com",
    href: "mailto:fluxurioustech@gmail.com",
  },
  whatsapp: {
    label: "WhatsApp Direct",
    href: "https://wa.me/918591903004?text=Hi%20Fluxurious%20Tech%2C%20I%27d%20like%20to%20discuss%20a%20new%20project.",
  },
} as const;

export const faqs = [
  {
    question: "How long does a project take?",
    answer:
      "A full product takes one 4-week sprint. Small pieces such as a landing page or prototype take 3 to 7 days.",
  },
  {
    question: "Do we own the source code and design files?",
    answer:
      "Yes. Everything we design and write belongs to you, delivered in a standard repository with setup notes.",
  },
  {
    question: "How do we track progress during the sprint?",
    answer:
      "We share a live staging preview every week so you can test real screens and give direct feedback.",
  },
  {
    question: "Can you work with an existing codebase?",
    answer:
      "Yes. We can audit, extend, or rebuild an existing web or mobile application after a short technical review.",
  },
  {
    question: "What happens if our scope changes mid-sprint?",
    answer:
      "We trade items of equal size within the sprint or queue new ideas for a follow-up sprint so launch stays on time.",
  },
  {
    question: "What do you need from us to get started?",
    answer:
      "A short brief covering your users, core workflows, and target launch window is enough for us to propose a plan.",
  },
] as const;

export interface RoadmapStep {
  week: number;
  theme: string;
  title: string;
  summary: string;
  outputs: string[];
}

export const roadmap: RoadmapStep[] = [
  {
    week: 1,
    theme: "Foundation",
    title: "Strategy and architecture",
    summary:
      "Lock scope, user flows, data models, and repository structure before writing feature code.",
    outputs: [
      "Technical specification and route map",
      "Database schema and API contract",
      "Design tokens and component inventory",
    ],
  },
  {
    week: 2,
    theme: "Build",
    title: "UI and core engine",
    summary:
      "Implement the primary interface, shared components, and core domain logic.",
    outputs: [
      "Responsive pages and reusable UI kit",
      "Core business workflows and validation",
      "Staging preview for early review",
    ],
  },
  {
    week: 3,
    theme: "Connect",
    title: "Full integration",
    summary:
      "Wire authentication, payments, third-party APIs, and end-to-end persistence.",
    outputs: [
      "Connected database and auth flows",
      "External service and webhook handlers",
      "Automated integration test coverage",
    ],
  },
  {
    week: 4,
    theme: "Launch",
    title: "Polish and deployment",
    summary:
      "Harden accessibility, performance, and monitoring, then hand over the production build.",
    outputs: [
      "Accessibility and responsive QA pass",
      "Production deployment and CI checks",
      "Clean repository and handover notes",
    ],
  },
];

export interface ServiceItem {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  highlights: [string, string, string];
  output: string;
}

export const services: ServiceItem[] = [
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    summary:
      "Clear information hierarchy, accessible component systems, and high-contrast interfaces.",
    stack: ["Figma", "Design Tokens", "WCAG AA"],
    highlights: [
      "Structured user flows and wireframes",
      "Reusable component and token library",
      "Mobile-first responsive layouts",
    ],
    output: "Design system and clickable prototype",
  },
  {
    slug: "frontend-development",
    name: "Frontend Development",
    summary:
      "Fast, type-safe web applications built with modern React and Next.js App Router.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Server-first rendering for fast loads",
      "Strict TypeScript and clean state",
      "Keyboard and screen-reader support",
    ],
    output: "Production web frontend",
  },
  {
    slug: "backend-and-database",
    name: "Backend and Database",
    summary:
      "Reliable APIs, relational data modeling, and role-based access control.",
    stack: ["Node.js", "PostgreSQL", "Prisma", "REST"],
    highlights: [
      "Normalized schemas with safe migrations",
      "Input validation at every boundary",
      "Structured error handling and logging",
    ],
    output: "Documented API and database layer",
  },
  {
    slug: "mobile-apps",
    name: "Mobile Apps",
    summary:
      "Cross-platform mobile experiences with offline-friendly state and native feel.",
    stack: ["React Native", "Expo", "TypeScript"],
    highlights: [
      "Shared business logic across iOS and Android",
      "Smooth navigation and gesture handling",
      "Push notifications and deep linking",
    ],
    output: "Store-ready mobile application",
  },
  {
    slug: "full-stack-and-cloud",
    name: "Full Stack and Cloud",
    summary:
      "End-to-end product delivery with automated builds, previews, and observability.",
    stack: ["Next.js", "Docker", "Vercel", "GitHub Actions"],
    highlights: [
      "Single-command local and CI workflows",
      "Environment isolation and secret safety",
      "Zero-downtime deployment pipelines",
    ],
    output: "Deployed full-stack system",
  },
  {
    slug: "e-commerce-and-payments",
    name: "E-Commerce and Payments",
    summary:
      "Catalogs, carts, and verified checkout flows built for clarity and trust.",
    stack: ["Stripe", "Razorpay", "Next.js", "PostgreSQL"],
    highlights: [
      "Idempotent checkout and webhook handling",
      "Inventory and order status tracking",
      "Fast product filtering and search",
    ],
    output: "Live storefront with payment webhooks",
  },
  {
    slug: "ai-agents-and-chatbots",
    name: "AI Agents and Chatbots",
    summary:
      "Focused assistants grounded in your documentation and guarded by clear boundaries.",
    stack: ["TypeScript", "OpenAI API", "Vector Search"],
    highlights: [
      "Retrieval over curated knowledge bases",
      "Streaming responses with fallback states",
      "Strict prompt and rate-limit controls",
    ],
    output: "Embedded assistant with eval suite",
  },
  {
    slug: "seo-and-growth",
    name: "SEO and Growth",
    summary:
      "Technical SEO foundations, semantic markup, and clean analytics instrumentation.",
    stack: ["Metadata API", "Schema.org", "Core Web Vitals"],
    highlights: [
      "Semantic headings and structured data",
      "Fast first-byte and minimal layout shift",
      "Privacy-respecting event tracking",
    ],
    output: "Technical SEO audit and fixes",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Clear communication from day one. Every question was answered quickly and decisions were documented in plain language.",
    name: "Placeholder client A",
    role: "Founder, sample startup",
  },
  {
    quote:
      "Weekly demos kept our team aligned on progress, so we could review real working screens instead of guessing from slides.",
    name: "Placeholder client B",
    role: "Product Lead, sample company",
  },
  {
    quote:
      "The handover was clean and well structured, with a readable codebase and clear notes our internal team could pick up immediately.",
    name: "Placeholder client C",
    role: "Operations Director, sample studio",
  },
];
