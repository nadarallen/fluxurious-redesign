"use client";

import { useRef, type ReactNode } from "react";
import { clamp } from "@/lib/scroll";
import { useScrollFrame } from "./useScrollFrame";
import styles from "./projects.module.css";

/** Starts leaned back and stands up as it is scrolled to, with a little layer parallax. */
function update(element: HTMLElement) {
  const box = element.getBoundingClientRect();
  const view = window.innerHeight;
  const centre = box.top + box.height / 2;
  const flat = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
  const lean = flat ? 0 : 18 * clamp((centre - view * 0.56) / (view * 0.42));
  const through = clamp((view - box.top) / (view + box.height));
  element.style.setProperty("--stand", `${lean.toFixed(2)}deg`);
  element.style.setProperty("--par", `${((0.55 - through) * box.height * 0.045).toFixed(2)}px`);
}

function still(element: HTMLElement) {
  element.style.removeProperty("--stand");
  element.style.removeProperty("--par");
}

export function ScrollStand({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFrame(ref, update, still);

  return (
    <div ref={ref} className={`${styles.stand} ${className}`}>
      <div className={styles.standBody}>{children}</div>
    </div>
  );
}
