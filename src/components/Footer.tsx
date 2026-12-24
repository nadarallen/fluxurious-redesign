import Link from "next/link";
import { Pill } from "@/components/ui";

const solutionLinks = [
  { href: "/services#ui-ux-design", label: "UI/UX Design" },
  { href: "/services#frontend-development", label: "Frontend Development" },
  { href: "/services#backend-and-database", label: "Backend and Database" },
  { href: "/services#mobile-apps", label: "Mobile Apps" },
  { href: "/services#full-stack-and-cloud", label: "Full Stack and Cloud" },
  { href: "/services#e-commerce-and-payments", label: "E-Commerce and Payments" },
];

const companyLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

const studioStandards = [
  "You own the code",
  "4-week production handover",
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0 space-y-4">
            <p className="font-display text-lg font-bold tracking-wider text-white">
              FLUXURIOUS
            </p>
            <Pill className="text-white">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              Open for 4-week sprints
            </Pill>
            <p className="text-xs text-muted">
              Assignment redesign, not affiliated.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-sm font-semibold text-white">
              Solutions
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {solutionLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-sm font-semibold text-white">
              Company
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-sm font-semibold text-white">
              Studio standards
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {studioStandards.map((standard) => (
                <li key={standard}>{standard}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
