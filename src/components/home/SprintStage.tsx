"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Hardware3D } from "@/components/three-d/hardware/Hardware3D";
import { roadmap as weeks } from "@/data/site";
import { clamp, range, useStage } from "@/lib/scroll";
import { isPinned, usePinned } from "./usePinned";
import styles from "./stage.module.css";

/** How much scrolling the pinned stage takes, in screen heights (keep it at 2 or more). */
const PINNED_SCREENS = 2.8;

const SCENE =
  "A circuit board built up over four weeks: bare board, chips, ports, then a gold-plated drone that lifts off";

/**
 * Turns scroll progress into build progress. Each week gets an equal share: the
 * new parts land early in it and then rest, so there is time to read. In week 4
 * the drone comes together first and lifts off after.
 */
function pace(scroll: number) {
  const position = range(scroll, 0.02, 0.94) * 4;
  const week = Math.min(3, Math.floor(position));
  const within = position - week;
  const build =
    week < 3
      ? (week + clamp(within / 0.72)) / 4
      : 0.75 + 0.15 * range(within, 0, 0.45) + 0.1 * range(within, 0.55, 0.95);
  return { week, build };
}

export function SprintStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef(1);
  const scrollRef = useRef(0);
  const [week, setWeek] = useState(0);

  function render(scroll: number) {
    scrollRef.current = scroll;
    const pinned = isPinned(stickyRef.current);
    const next = pinned ? pace(scroll) : { week: 0, build: 1 };
    progressRef.current = next.build;
    if (railRef.current) railRef.current.style.transform = `scaleY(${clamp((next.build * 4) / 3)})`;
    setWeek(next.week);
  }

  useStage(sectionRef, render);
  usePinned(sectionRef, contentRef, () => render(scrollRef.current));

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      style={{ "--stage-length": `${PINNED_SCREENS * 100}svh` } as CSSProperties}
      aria-labelledby="sprint-title"
    >
      <div ref={stickyRef} className={styles.sticky}>
        <div ref={contentRef} className={`${styles.content} mx-auto max-w-[76rem] px-5 sm:px-8`}>
          <h2 id="sprint-title" className={`${styles.title} type-title text-ink`} data-reveal>
            From bare board to takeoff in four weeks
          </h2>

          <div className={styles.plates}>
            <div className={styles.glow} aria-hidden="true" />
            <Hardware3D progressRef={progressRef} className="relative h-full w-full" label={SCENE} />
          </div>

          <div className={styles.weeks}>
            <div className={styles.rail} aria-hidden="true">
              <span className={styles.track}>
                <span ref={railRef} className={`${styles.trackFill} foil`} />
              </span>
              {weeks.map((step, index) => (
                <span key={step.week} className={styles.node} data-done={index <= week}>
                  {step.week}
                </span>
              ))}
            </div>
            <ol className={styles.list}>
              {weeks.map((step, index) => (
                <li key={step.week} className={styles.week} data-active={index === week}>
                  <span className={styles.badge} aria-hidden="true">
                    {step.week}
                  </span>
                  <h3 className={`${styles.weekTitle} text-ink`}>{step.title}</h3>
                  <p className={`${styles.summary} text-muted`}>{step.summary}</p>
                  <ul className={styles.outputs}>
                    {step.outputs.map((output) => (
                      <li key={output}>
                        <svg viewBox="0 0 16 10" aria-hidden="true">
                          <path d="M8 1 15 5 8 9 1 5Z" />
                        </svg>
                        {output}
                      </li>
                    ))}
                  </ul>
                  <p className={`${styles.meta} type-label text-gold`}>
                    Week {step.week} of {weeks.length}: {step.theme}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
