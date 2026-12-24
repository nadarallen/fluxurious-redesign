import Link from "next/link";
import type { ReactNode } from "react";

export function Chip({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`type-label inline-flex min-h-9 items-center rounded-full border border-line-strong bg-canvas px-3 py-1 text-muted ${className}`}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-3xl border border-line bg-canvas p-6 ${className}`}>
      {children}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ink";
  size?: "sm" | "md";
  className?: string;
}) {
  const styles =
    variant === "primary"
      ? "foil border border-transparent"
      : variant === "ink"
        ? "border border-ink bg-ink text-white hover:bg-[#2b241a]"
        : "btn-outline border border-line-strong bg-canvas text-ink hover:bg-tint";

  return (
    <Link
      href={href}
      className={`pressable inline-flex items-center justify-center rounded-full font-semibold ${
        size === "sm" ? "min-h-11 px-5 text-sm" : "min-h-12 px-6 text-base"
      } ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Section({
  id,
  title,
  intro,
  tone = "canvas",
  splitHeader = false,
  noTopPadding = false,
  className = "",
  children,
}: {
  id?: string;
  title?: string;
  intro?: string;
  tone?: "canvas" | "paper";
  splitHeader?: boolean;
  noTopPadding?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const header = (title || intro) && (
    <div
      className={`mb-10 ${
        splitHeader && title && intro
          ? "grid gap-4 md:grid-cols-2 md:items-end md:gap-12"
          : "max-w-[62ch]"
      }`}
    >
      {title && <h2 className="type-title text-ink">{title}</h2>}
      {intro && (
        <p className={`type-lead text-muted ${splitHeader ? "md:justify-self-end" : "mt-3"}`}>
          {intro}
        </p>
      )}
    </div>
  );

  return (
    <section
      id={id}
      className={`${tone === "paper" ? "bg-paper" : "bg-canvas"} ${
        noTopPadding ? "pt-0 pb-[72px] md:pb-32" : "py-[72px] md:py-32"
      } ${className}`}
    >
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        {header}
        {children}
      </div>
    </section>
  );
}

export function PageHero({
  title,
  intro,
  primaryAction,
  secondaryAction,
  illustration,
  compactBottom = false,
}: {
  title: ReactNode;
  intro: string;
  primaryAction: { href: string; label: string };
  secondaryAction: { href: string; label: string };
  illustration?: ReactNode;
  compactBottom?: boolean;
}) {
  return (
    <section className={`pt-14 ${compactBottom ? "pb-10" : "pb-14 md:pb-20"}`}>
      <div className="mx-auto grid max-w-[76rem] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className={illustration ? "lg:col-span-7" : "lg:col-span-10"}>
          <h1 className="type-hero max-w-[14ch] text-ink">{title}</h1>
          <p className="type-lead mt-6 max-w-[62ch] text-muted">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={primaryAction.href}>{primaryAction.label}</ButtonLink>
            <ButtonLink href={secondaryAction.href} variant="secondary">
              {secondaryAction.label}
            </ButtonLink>
          </div>
        </div>
        {illustration && (
          <div className="lg:col-span-5" aria-hidden="true">
            {illustration}
          </div>
        )}
      </div>
    </section>
  );
}

export function StatCard({
  value,
  label,
  detail,
}: {
  value: string;
  label: string;
  detail: string;
}) {
  return (
    <div className="border-t border-line-strong pt-5">
      <p className="type-figure text-ink">{value}</p>
      <p className="type-label mt-2 text-gold">{label}</p>
      <p className="mt-2 max-w-[62ch] text-sm text-muted">{detail}</p>
    </div>
  );
}

export function CtaBand({
  title,
  text,
  primaryAction,
  secondaryAction,
}: {
  title: string;
  text: string;
  primaryAction: { href: string; label: string };
  secondaryAction: { href: string; label: string };
}) {
  return (
    <div className="w-full rounded-3xl p-7 shadow-warm foil sm:p-10 lg:p-12">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[62ch]">
          <h2 className="type-title text-ink">{title}</h2>
          <p className="type-lead mt-4 text-ink">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 sm:shrink-0 sm:flex-nowrap">
          <ButtonLink href={primaryAction.href} variant="ink">
            {primaryAction.label}
          </ButtonLink>
          <ButtonLink
            href={secondaryAction.href}
            variant="secondary"
            className="border-white bg-white hover:bg-paper"
          >
            {secondaryAction.label}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isLast ? "font-semibold text-ink" : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-gold hover:underline underline-offset-4"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
