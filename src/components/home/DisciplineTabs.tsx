"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { Chip } from "@/components/ui";
import type { ServiceItem } from "@/data/site";
import styles from "./tabs.module.css";

export type Discipline = ServiceItem & { label: string; icon: IconName };

// Like components/Tabs, but the list stands upright on wide screens, takes the
// up and down keys, and every panel stays readable without JavaScript.
export function DisciplineTabs({ items }: { items: Discipline[] }) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    function place() {
      const list = listRef.current;
      const marker = markerRef.current;
      const tab = tabs.current[active];
      if (!list || !marker || !tab) return;
      marker.style.transform =
        getComputedStyle(list).flexDirection === "column"
          ? `translate(0, ${tab.offsetTop}px) scale(3, ${tab.offsetHeight})`
          : `translate(${tab.offsetLeft}px, ${tab.offsetTop + tab.offsetHeight - 3}px) scale(${tab.offsetWidth}, 3)`;
    }
    place();
    const observer = new ResizeObserver(place);
    if (listRef.current) observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [active]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = items.length;
    const next = {
      ArrowRight: (index + 1) % count,
      ArrowDown: (index + 1) % count,
      ArrowLeft: (index - 1 + count) % count,
      ArrowUp: (index - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className={styles.layout}>
      <div ref={listRef} role="tablist" aria-label="Disciplines" className={styles.list}>
        <span ref={markerRef} className={styles.marker} aria-hidden="true" />
        {items.map((item, index) => (
          <button
            key={item.slug}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`discipline-tab-${item.slug}`}
            aria-controls={`discipline-panel-${item.slug}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={styles.tab}
          >
            <Icon name={item.icon} className="h-5 w-5 shrink-0 text-gold" />
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.panels}>
        {items.map((item, index) => (
          <div
            key={item.slug}
            id={`discipline-panel-${item.slug}`}
            role="tabpanel"
            aria-labelledby={`discipline-tab-${item.slug}`}
            tabIndex={0}
            data-active={index === active}
            className={styles.panel}
          >
            <div className={styles.main}>
              <h3 className={`${styles.name} text-ink`}>{item.name}</h3>
              <p className="type-lead mt-4 max-w-[40ch] text-muted">{item.summary}</p>
              <ul className={styles.highlights}>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>
                    <Icon name="check" className="h-5 w-5 shrink-0 text-gold" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <Link href={`/services#${item.slug}`} className={`${styles.more} type-label text-gold`}>
                More about {item.name}
              </Link>
            </div>

            <div className={styles.side}>
              <Emblem name={item.icon} />
              <dl>
                <dt className="type-label text-ink">Stack</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {item.stack.map((tool) => (
                    <Chip key={tool}>{tool}</Chip>
                  ))}
                </dd>
                <dt className="type-label mt-6 border-t border-line pt-5 text-ink">What you get</dt>
                <dd className={`${styles.output} text-ink`}>{item.output}</dd>
              </dl>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The discipline's icon set on a single gold plate. */
function Emblem({ name }: { name: IconName }) {
  return (
    <div className={styles.emblem} aria-hidden="true">
      <svg viewBox="0 0 240 190" focusable="false">
        <g fill="none" stroke="#c9a047">
          <path d="M120 70 230 128 120 186 10 128Z" strokeOpacity="0.4" />
          <path d="M120 88 196 128 120 168 44 128Z" strokeOpacity="0.7" />
        </g>
        <path d="M30 80v12l90 47 90-47V80l-90 47Z" fill="#b08a35" />
        <path d="M120 127v12l90-47V80Z" fill="#8c671d" />
        <path d="M120 33 210 80 120 127 30 80Z" fill="#f4e6b8" stroke="#fffbe9" strokeWidth="2" />
      </svg>
      <span className={styles.glyph}>
        <Icon name={name} strokeWidth={1.1} className="h-full w-full" />
      </span>
    </div>
  );
}
