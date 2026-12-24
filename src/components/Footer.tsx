import Link from "next/link";
import { Pill } from "@/components/ui";
import { contact } from "@/data/site";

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
                  <Link
                    href={item.href}
                    className="hover:text-white hover:underline underline-offset-4"
                  >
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
                  <Link
                    href={item.href}
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-sm font-semibold text-white">
              Contact
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a
                  href={contact.phone.href}
                  className="inline-block max-w-full py-1 wrap-anywhere hover:text-white hover:underline underline-offset-4"
                >
                  {contact.phone.label}
                </a>
              </li>
              <li>
                <a
                  href={contact.email.href}
                  className="inline-block max-w-full py-1 wrap-anywhere hover:text-white hover:underline underline-offset-4"
                >
                  {contact.email.label}
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block max-w-full py-1 wrap-anywhere hover:text-white hover:underline underline-offset-4"
                >
                  {contact.whatsapp.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
