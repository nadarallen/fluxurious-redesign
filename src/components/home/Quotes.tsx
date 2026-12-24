"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { testimonials as items } from "@/data/site";
import styles from "./quotes.module.css";

export function Quotes() {
  const [active, setActive] = useState(0);
  const move = (by: number) => setActive((index) => (index + by + items.length) % items.length);

  return (
    <section className="bg-paper py-[72px] md:py-32" aria-labelledby="quotes-title">
      <div className={`${styles.layout} mx-auto max-w-[76rem] px-5 sm:px-8`}>
        <div className={styles.head} data-reveal>
          <h2 id="quotes-title" className="type-title text-ink">
            What clients say
          </h2>
          <p className="mt-4 max-w-[30ch] text-muted">
            Sample placeholder quotes included for this assignment.
          </p>
        </div>

        <div className={styles.controls}>
          <button type="button" aria-label="Previous quote" onClick={() => move(-1)} className={`${styles.arrow} pressable`}>
            <Icon name="arrow-left" className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next quote" onClick={() => move(1)} className={`${styles.arrow} pressable`}>
            <Icon name="arrow-right" className="h-5 w-5" />
          </button>
          <p className={styles.counter} aria-live="polite">
            {active + 1} of {items.length}
          </p>
        </div>

        <div className={styles.stage} data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <svg className={styles.mark} viewBox="0 0 96 72" aria-hidden="true">
            <path d="M0 72V44C0 20 13 6 38 0l4 11C28 16 21 24 20 34h20v38H0Zm54 0V44c0-24 13-38 38-44l4 11c-14 5-21 13-22 23h20v38H54Z" />
          </svg>
          <div className={styles.quotes} aria-live="polite">
            {items.map((item, index) => (
              <figure key={item.name} className={styles.quote} data-active={index === active}>
                <blockquote>
                  <p className={styles.text}>{item.quote}</p>
                </blockquote>
                <figcaption className={styles.by}>
                  <span className="font-semibold text-ink">{item.name}</span>
                  <span className="text-muted">{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
