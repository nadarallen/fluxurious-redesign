"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { ButtonLink } from "@/components/ui";
import { addOns, formatRupees, plans } from "@/data/pricing";
import styles from "./pricing.module.css";

/** Pick a plan and extras, see the sample total. Nothing is stored or sent. */
export function ScopeEstimator() {
  const [planSlug, setPlanSlug] = useState("web");
  const [extras, setExtras] = useState<string[]>([]);

  const plan = plans.find((item) => item.slug === planSlug) ?? plans[0];
  const chosen = addOns.filter((item) => extras.includes(item.slug));
  const total = chosen.reduce((sum, item) => sum + item.price, plan.price);

  function toggle(slug: string) {
    setExtras((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
  }

  return (
    <div className={styles.estimator}>
      <div className="min-w-0">
        <fieldset>
          <legend className="type-card text-ink">Start with a plan</legend>
          <div className="mt-5 grid gap-3">
            {plans.map((item) => (
              <label key={item.slug} className={styles.option}>
                <input
                  type="radio"
                  name="plan"
                  value={item.slug}
                  checked={item.slug === planSlug}
                  onChange={() => setPlanSlug(item.slug)}
                  className={styles.radio}
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{item.name}</span>
                  <span className="block text-sm text-muted">{item.timeline}</span>
                </span>
                <span className="font-semibold text-ink tabular-nums">{formatRupees(item.price)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <legend className="type-card text-ink">Add what you need</legend>
          <div className="mt-5 grid gap-3">
            {addOns.map((item) => (
              <label key={item.slug} className={styles.option}>
                <input
                  type="checkbox"
                  role="switch"
                  checked={extras.includes(item.slug)}
                  onChange={() => toggle(item.slug)}
                  className={styles.switch}
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{item.name}</span>
                  <span className="block text-sm text-muted">{item.detail}</span>
                </span>
                <span className="text-ink tabular-nums">+{formatRupees(item.price)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className={styles.summary}>
        <h3 className="type-card text-ink">Your sample scope</h3>
        <p className="mt-5" role="status">
          <span className="sr-only">Sample total </span>
          <span className={`${styles.total} text-ink`}>{formatRupees(total)}</span>
        </p>
        <p className="mt-2 text-sm text-muted">Sample estimate, not a quote.</p>
        <ul className="mt-6 space-y-3 border-t border-line-strong pt-6 text-[0.9375rem] text-ink">
          {[...plan.inclusions, ...chosen.map((item) => item.name)].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-gold" />
              <span className="min-w-0">{item}</span>
            </li>
          ))}
        </ul>
        <ButtonLink href="/contact" className="mt-8 w-full">
          Discuss this scope
        </ButtonLink>
      </div>
    </div>
  );
}
