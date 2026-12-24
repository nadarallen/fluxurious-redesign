import Link from "next/link";
import { CircuitField } from "@/components/effects/CircuitField";
import { Icon, type IconName } from "@/components/Icon";
import { contact, services } from "@/data/site";

const companyLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

const serviceIcons: Record<string, IconName> = {
  "ui-ux-design": "design",
  "frontend-development": "frontend",
  "backend-and-database": "backend",
  "mobile-apps": "mobile",
  "full-stack-and-cloud": "cloud",
  "e-commerce-and-payments": "commerce",
  "ai-agents-and-chatbots": "assistant",
  "seo-and-growth": "growth",
};

export default function Footer() {
  return (
    <footer className="bg-paper">
      <div className="relative isolate overflow-clip border-b border-line-strong">
        <CircuitField mask="right" className="-z-10" />
        <div className="mx-auto max-w-[76rem] px-5 py-20 sm:px-8 md:py-28">
          <h2 className="type-title max-w-[14ch] text-ink">Have something to build?</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable foil inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold"
            >
              <Icon name="chat" className="h-5 w-5" />
              WhatsApp Direct
            </a>
            <a
              href={contact.email.href}
              className="btn-outline pressable inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-strong bg-canvas px-6 font-semibold text-ink hover:bg-tint"
            >
              <Icon name="mail" className="h-5 w-5 text-gold" />
              Email us
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="min-w-0">
            <Link href="/" className="inline-flex min-h-11 items-center font-display text-xl font-bold tracking-[0.12em] text-ink">
              FLUXURIOUS
            </Link>
            <p className="mt-4 max-w-[34ch] text-sm text-muted">
              A product engineering studio that designs, builds, and ships software in focused sprints.
            </p>
            <p className="mt-5 text-sm text-muted">
              Assignment redesign, not affiliated.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className="type-label text-ink">Solutions</h2>
            <ul className="mt-3 space-y-1">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-gold hover:underline underline-offset-4"
                  >
                    <Icon name={serviceIcons[service.slug]} className="h-4 w-4 shrink-0 text-gold" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="type-label text-ink">Company</h2>
            <ul className="mt-3 space-y-1">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-muted hover:text-gold hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="type-label text-ink">Studio standards</h2>
            <div className="mt-4 border-t border-line pt-4">
              <p className="font-semibold text-ink">You own the code</p>
              <p className="mt-1 text-sm text-muted">
                Full repository and design files
              </p>
            </div>
            <div className="mt-4 border-t border-line pt-4">
              <p className="font-semibold text-ink">4-week production handover</p>
              <p className="mt-1 text-sm text-muted">
                From kickoff to a live release
              </p>
            </div>
            <a
              href={contact.phone.href}
              className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-ink hover:text-gold hover:underline underline-offset-4"
            >
              <Icon name="phone" className="h-5 w-5 text-gold" />
              {contact.phone.label}
            </a>
          </div>
        </div>

        <div
          data-footer-bottom
          className="flex min-h-16 items-center justify-between border-t border-line-strong py-3"
        >
          <Link
            href="#top"
            className="inline-flex min-h-11 items-center font-semibold text-gold hover:underline underline-offset-4"
          >
            Back to top
          </Link>
        </div>
      </div>
    </footer>
  );
}
