import Link from "next/link";
import type { ReactNode } from "react";

export function Pill({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`type-label inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1 text-brand-soft ${className}`}
    >
      {children}
    </span>
  );
}

export function Chip({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`type-label inline-flex items-center rounded-full border border-line bg-ink px-3 py-1 text-muted ${className}`}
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
    <div
      className={`rounded-2xl border border-line bg-panel p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const styles =
    variant === "primary"
      ? "bg-brand-deep text-white hover:bg-brand-hover"
      : "border border-line bg-panel text-white hover:border-brand-soft";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors active:translate-y-px ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  glow = false,
  noTopPadding = false,
  className = "",
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  glow?: boolean;
  noTopPadding?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`${noTopPadding ? "pt-0 pb-12 md:pb-16" : "py-12 md:py-16"} ${glow ? "glow" : ""} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {(eyebrow || title || intro) && (
          <div className="mb-8 max-w-[65ch]">
            {eyebrow && <Pill className="mb-4">{eyebrow}</Pill>}
            {title && <h2 className="type-title text-white">{title}</h2>}
            {intro && <p className="type-lead mt-3 text-muted">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  primaryAction,
  secondaryAction,
  illustration,
  compactBottom = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro: string;
  primaryAction: { href: string; label: string };
  secondaryAction: { href: string; label: string };
  illustration?: ReactNode;
  compactBottom?: boolean;
}) {
  return (
    <section
      className={`glow pt-14 ${compactBottom ? "pb-10" : "pb-10 md:pb-14"}`}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {eyebrow && <Pill className="mb-5">{eyebrow}</Pill>}
          <h1 className="type-hero text-white">{title}</h1>
          <p className="type-lead mt-4 max-w-[65ch] text-muted">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={primaryAction.href} variant="primary">
              {primaryAction.label}
            </ButtonLink>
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
    <Card>
      <p className="type-figure text-white">{value}</p>
      <p className="type-label mt-2 text-brand-soft">{label}</p>
      <p className="mt-2 max-w-[65ch] text-sm text-muted">{detail}</p>
    </Card>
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
    <Card className="glow w-full">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[65ch]">
          <h2 className="type-title text-white">{title}</h2>
          <p className="type-lead mt-3 text-muted">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 sm:shrink-0 sm:flex-nowrap">
          <ButtonLink href={primaryAction.href} variant="primary">
            {primaryAction.label}
          </ButtonLink>
          <ButtonLink href={secondaryAction.href} variant="secondary">
            {secondaryAction.label}
          </ButtonLink>
        </div>
      </div>
    </Card>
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
                  className={isLast ? "font-semibold text-white" : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-brand-soft"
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
