"use client";

import { useRef } from "react";
import type { ProjectTimelineItem } from "@/data/projects";
import { clamp } from "@/lib/scroll";
import { useScrollFrame } from "./useScrollFrame";
import styles from "./projects.module.css";

/* The line's tip sits at this height in the window. */
const TIP = 0.68;

/* The site's four plates: one for each week done so far. */
function Plates({ done }: { done: number }) {
  return (
    <svg viewBox="0 0 24 24" className="relative h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
      {[4, 3, 2, 1].map((plate) => (
        <path
          key={plate}
          d={`M12 ${19.5 - plate * 3.6}l8 3-8 3-8-3Z`}
          fill={plate <= done ? "currentColor" : "var(--color-canvas)"}
        />
      ))}
    </svg>
  );
}

function update(list: HTMLElement) {
  const rail = list.querySelector<HTMLElement>("[data-rail]");
  if (!rail) return;
  const box = rail.getBoundingClientRect();
  const tip = window.innerHeight * TIP;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const drawn = atEnd ? 1 : clamp((tip - box.top) / box.height);
  list.style.setProperty("--drawn", drawn.toFixed(4));
  const reach = box.top + box.height * drawn;
  for (const marker of list.querySelectorAll<HTMLElement>("[data-marker]")) {
    const passed = marker.getBoundingClientRect().top + marker.offsetHeight / 2 <= reach + 1;
    marker.closest("li")?.toggleAttribute("data-pending", !passed);
  }
}

function still(list: HTMLElement) {
  list.style.removeProperty("--drawn");
  for (const item of list.querySelectorAll("li")) item.removeAttribute("data-pending");
}

export function DrawnTimeline({ items }: { items: ProjectTimelineItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFrame(ref, update, still);

  return (
    <div ref={ref} className="relative">
      <div data-rail aria-hidden="true" className="absolute top-6 bottom-6 left-[1.4375rem] w-0.5">
        <div className="absolute inset-0 bg-line" />
        <div className={`absolute inset-0 bg-gold-mid ${styles.lineFill}`} />
      </div>
      <ol className="relative">
        {items.map((item) => (
          <li key={item.week} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-5 pb-12 last:pb-0 sm:gap-8 md:pb-16">
            <span
              data-marker
              aria-hidden="true"
              className={`${styles.marker} flex h-12 w-12 items-center justify-center rounded-full`}
            >
              <Plates done={item.week} />
            </span>
            <div className="min-w-0 pt-2">
              <h3 className="type-card text-ink">Week {item.week}</h3>
              <p className="type-lead mt-2 max-w-[46ch] text-muted">{item.work}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
