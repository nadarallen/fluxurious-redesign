"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { GoldPlates3D } from "@/components/three-d/GoldPlates3D";
import { roadmap as weeks } from "@/data/site";
import { clamp, range, useStage } from "@/lib/scroll";
import { PlateFloor, PlateSlots, SprintPlates, paintPlates } from "./SprintPlates";
import { isPinned, usePinned } from "./usePinned";
import styles from "./stage.module.css";

/** How much scrolling the pinned stage takes, in screen heights (keep it at 2 or more). */
const PINNED_SCREENS = 3.4;

/**
 * Turns scroll progress into build progress. Each week gets an equal share: the
 * plate lands early in it and then rests, so there is time to read. In week 4
 * the plate seats first and the light passes over the finished block after.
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
  const platesRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef(1);
  const scrollRef = useRef(0);
  const [week, setWeek] = useState(0);
  const [live, setLive] = useState(false);

  function render(scroll: number) {
    scrollRef.current = scroll;
    const pinned = isPinned(stickyRef.current);
    const next = pinned ? pace(scroll) : { week: 0, build: 1 };
    progressRef.current = next.build;
    if (platesRef.current) paintPlates(platesRef.current, next.build);
    if (railRef.current) railRef.current.style.transform = `scaleY(${clamp((next.build * 4) / 3)})`;
    setWeek(next.week);
  }

  useStage(sectionRef, render);
  usePinned(sectionRef, contentRef, () => render(scrollRef.current));

  // The stage's own canvas starts only once the hero's plates have left the screen.
  useEffect(() => {
    const element = sectionRef.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLive(true);
      },
      { rootMargin: "0px 0px -75% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // A newly mounted drawing starts finished, so bring it up to date.
  useEffect(() => {
    if (live && platesRef.current) paintPlates(platesRef.current, progressRef.current);
  }, [live]);

  const drawing = <SprintPlates id="stage-plates" />;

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
            Watch four weeks stack up
          </h2>

          <div ref={platesRef} className={styles.plates}>
            <div className={styles.glow} aria-hidden="true" />
            <div className={styles.layer}>
              <PlateFloor />
            </div>
            <div className={styles.layer}>
              <PlateSlots />
            </div>
            {live ? (
              <GoldPlates3D
                progressRef={progressRef}
                className="h-full w-full"
                label="Four plates, one for each week of the sprint, stacking into a finished gold block"
                fallback={drawing}
              />
            ) : (
              <div
                className="h-full w-full"
                role="img"
                aria-label="Four plates, one for each week of the sprint, stacking into a finished gold block"
              >
                {drawing}
              </div>
            )}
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
