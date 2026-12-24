/** Sample prices for this assignment. They are not the studio's real rates. */
export interface Plan {
  slug: string;
  name: string;
  audience: string;
  price: number;
  timeline: string;
  featured: boolean;
  picture: string;
  inclusions: string[];
}

export const plans: Plan[] = [
  {
    slug: "prototype",
    name: "Design and prototype",
    audience: "For founders validating a flow or preparing a pitch.",
    price: 40000,
    timeline: "3 to 7 days",
    featured: false,
    picture: "/stills/tablet-1.webp",
    inclusions: [
      "Core user flow and information architecture",
      "High-contrast UI kit and design tokens",
      "Clickable desktop and mobile prototype",
      "Accessibility and contrast check",
      "Clean Figma handover",
    ],
  },
  {
    slug: "web",
    name: "Full-stack web platform",
    audience: "For teams launching a complete web product or SaaS.",
    price: 180000,
    timeline: "One 4-week sprint",
    featured: true,
    picture: "/stills/laptop-1.webp",
    inclusions: [
      "Technical spec, schema, and route map",
      "Responsive Next.js frontend and UI system",
      "Database, auth, and core API endpoints",
      "Payment or third-party webhook integration",
      "Weekly staging demos and QA pass",
      "Production deployment and repo handover",
    ],
  },
  {
    slug: "mobile",
    name: "Mobile app",
    audience: "For products that need iOS and Android in users' hands.",
    price: 220000,
    timeline: "One 4-week sprint",
    featured: false,
    picture: "/stills/phone-1.webp",
    inclusions: [
      "Cross-platform React Native & Expo build",
      "Navigation, forms, and offline-friendly state",
      "Push notifications and deep linking",
      "Connected API and authentication",
      "TestFlight and internal APK builds",
      "Store submission checklist and handover",
    ],
  },
];

export const addOns = [
  { slug: "role", name: "Extra user role", detail: "A second portal, such as admin or staff", price: 25000 },
  { slug: "payments", name: "Extra payment integration", detail: "One more provider, tested end to end", price: 30000 },
  { slug: "migration", name: "Data migration", detail: "Import and clean your existing records", price: 35000 },
  { slug: "language", name: "Second language", detail: "Every screen, ready for translated text", price: 15000 },
];

/** One row per feature, one value per plan. true and false become icons. */
export const comparison: { feature: string; values: (string | boolean)[] }[] = [
  { feature: "Timeline", values: ["3 to 7 days", "4 weeks", "4 weeks"] },
  { feature: "Design system", values: [true, true, true] },
  { feature: "Working frontend", values: ["Prototype", true, true] },
  { feature: "Database and sign-in", values: [false, true, true] },
  { feature: "Payments or webhooks", values: [false, "One included", "Add-on"] },
  { feature: "iOS and Android builds", values: [false, false, true] },
  { feature: "Weekly demos", values: [false, true, true] },
  { feature: "Handover", values: ["Figma file", "Code and docs", "Code and store checklist"] },
];

const rupees = new Intl.NumberFormat("en-IN");

/** 180000 becomes ₹1,80,000. */
export function formatRupees(amount: number): string {
  return `₹${rupees.format(amount)}`;
}
