"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FocusEvent } from "react";
import ScrollThread from "@/components/effects/ScrollThread";
import { Icon, type IconName } from "@/components/Icon";
import { contact, services } from "@/data/site";

const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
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

function isCurrentPath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileTop, setMobileTop] = useState(0);
  const [lastPathname, setLastPathname] = useState(pathname);
  const [pageChanges, setPageChanges] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLLIElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  // Close both menus on any route change, including the browser's back button.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setPageChanges((count) => count + 1);
    setServicesOpen(false);
    setMenuOpen(false);
  }

  const closeMenu = useCallback((returnFocus = false) => {
    setMenuOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 0);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (!servicesRef.current?.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setServicesOpen(false);
      servicesButtonRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const header = headerRef.current;
    const previousOverflow = document.body.style.overflow;

    function measureHeader() {
      if (window.innerWidth >= 768) {
        closeMenu();
        return;
      }
      if (header) setMobileTop(header.getBoundingClientRect().bottom);
    }
    measureHeader();
    mobilePanelRef.current
      ?.querySelector<HTMLElement>('a[href], button:not([disabled])')
      ?.focus();
    window.addEventListener("resize", measureHeader);
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab" || !mobilePanelRef.current) return;
      const focusable = mobilePanelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("resize", measureHeader);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  function onServicesFocusOut(event: FocusEvent<HTMLLIElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setServicesOpen(false);
    }
  }

  return (
    <header ref={headerRef} className="sticky top-0 z-40">
      <div className="w-full bg-gold px-4 py-1.5 text-center text-[13px] font-semibold text-white sm:text-sm">
        <p>Assignment redesign by Allen, not the official Fluxurious Tech site</p>
      </div>
      <div
        className={`border-b bg-canvas/92 backdrop-blur-md transition-colors ${
          scrolled ? "border-line" : "border-transparent"
        }`}
      >
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-[76rem] items-center justify-between gap-4 px-5 py-4 sm:px-8"
      >
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="inline-flex min-h-11 items-center font-display text-xl font-bold tracking-[0.12em] text-ink"
        >
          <span className="wordmark">
            FLUXURIOUS
            <span aria-hidden="true" className="wordmark-light">
              <span data-word="FLUXURIOUS" />
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.slice(0, 1).map((link) => {
            const active = isCurrentPath(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`nav-link ${active ? "nav-link-active" : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li
            ref={servicesRef}
            className="relative"
            onBlur={onServicesFocusOut}
          >
            <button
              ref={servicesButtonRef}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              aria-current={isCurrentPath(pathname, "/services") ? "page" : undefined}
              onClick={() => setServicesOpen((open) => !open)}
              className={`nav-link inline-flex items-center gap-1 ${
                isCurrentPath(pathname, "/services") ? "nav-link-active" : ""
              }`}
            >
              Services
              <Icon
                name="chevron"
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              id="services-menu"
              aria-hidden={!servicesOpen}
              inert={!servicesOpen}
              className={`absolute top-[calc(100%+1.5rem)] left-1/2 z-50 w-[min(48rem,calc(100vw-3rem))] -translate-x-1/2 origin-top rounded-3xl border border-line bg-canvas p-6 shadow-warm transition-[opacity,transform,visibility] duration-[250ms] ease-out ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 opacity-0"
              }`}
            >
              <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services#${service.slug}`}
                    onClick={() => setServicesOpen(false)}
                    className="group flex min-h-16 items-start gap-3 rounded-xl p-3 hover:bg-paper focus-visible:bg-paper"
                  >
                    <Icon
                      name={serviceIcons[service.slug]}
                      className="mt-1 h-5 w-5 shrink-0 text-gold"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-gold">
                        {service.name}
                      </span>
                      <span className="mt-1 block text-sm leading-5 text-muted">
                        {service.summary}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href="/services"
                onClick={() => setServicesOpen(false)}
                className="mt-4 flex min-h-12 items-center border-t border-line px-3 pt-4 font-semibold text-gold hover:underline underline-offset-4"
              >
                All services
              </Link>
            </div>
          </li>
          {navLinks.slice(1).map((link) => {
            const active = isCurrentPath(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`nav-link ${active ? "nav-link-active" : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/contact" className="pressable foil inline-flex min-h-12 items-center rounded-full px-6 font-semibold">
              Contact Us
            </Link>
          </li>
        </ul>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="pressable inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line-strong px-4 text-sm font-semibold text-ink md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>
      </div>

      <ScrollThread />
      {pageChanges > 0 && (
        <span key={pageChanges} aria-hidden="true" className="page-line">
          <span />
        </span>
      )}

      {menuOpen && (
        <div
          id="mobile-nav"
          ref={mobilePanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          style={{ top: mobileTop }}
          className="fixed right-0 bottom-0 left-0 z-50 overflow-y-auto bg-canvas px-6 py-8 md:hidden"
        >
          <nav aria-label="Mobile main">
            <ul className="space-y-1">
              {[...navLinks.slice(0, 1), { href: "/services", label: "Services" }, ...navLinks.slice(1)].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isCurrentPath(pathname, link.href) ? "page" : undefined}
                    onClick={() => closeMenu()}
                    className="flex min-h-16 items-center border-b border-line font-display text-3xl font-semibold tracking-tight text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-8 space-y-1">
              <li><a href={contact.phone.href} className="flex min-h-11 items-center gap-3 text-muted"><Icon name="phone" className="h-5 w-5 text-gold" />{contact.phone.label}</a></li>
              <li><a href={contact.email.href} className="flex min-h-11 items-center gap-3 text-muted"><Icon name="mail" className="h-5 w-5 text-gold" />{contact.email.label}</a></li>
              <li><a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 text-muted"><Icon name="chat" className="h-5 w-5 text-gold" />WhatsApp Direct</a></li>
            </ul>
            <Link href="/contact" onClick={() => closeMenu()} className="pressable foil mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 font-semibold">
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
