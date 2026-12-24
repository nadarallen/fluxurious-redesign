"use client";

import { useRef, useState, type CSSProperties } from "react";
import { BEATS, beatAt } from "@/components/three-d/rope/renderer";
import { SilkRope3D } from "@/components/three-d/rope/SilkRope3D";
import { useStage } from "@/lib/scroll";
import styles from "./rope.module.css";

/** Order matches the strands in the 3D scene. */
const beats = [
  { name: "Idea", line: "It starts with one thread: your idea.", thread: "#c9973a" },
  { name: "Design", line: "How it looks, reads and feels.", thread: "#e3cfa4" },
  { name: "Frontend", line: "Every screen people touch.", thread: "#ecc257" },
  { name: "Backend", line: "The rules that make it work.", thread: "#9a6a2c" },
  { name: "Database", line: "Everything it has to remember.", thread: "#5f4124" },
  { name: "Cloud", line: "Where it runs, day and night.", thread: "#e9e6df" },
  { name: "One rope. One team. Four weeks.", line: "Wound together, every strand carries the weight.", thread: "" },
];

export function RopeStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [beat, setBeat] = useState(0);

  useStage(sectionRef, (progress) => {
    progressRef.current = progress;
    setBeat(beatAt(progress));
  });

  function goTo(index: number) {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - window.innerHeight;
    // Land a little after the strand has started to wind, where its line is on screen.
    const place = index === 0 ? 0.01 : BEATS[index] + 0.075;
    window.scrollTo({ top: top + travel * place });
  }

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="rope-title" data-rope>
      <noscript>
        <style>{`[data-rope]{height:auto!important}[data-rope-stage]{position:relative!important;height:auto!important}[data-rope-beat]{position:static!important;opacity:1!important;transform:none!important}[data-rope-marks]{display:none!important}`}</style>
      </noscript>
      <div className={styles.stage} data-rope-stage>
        <SilkRope3D
          progressRef={progressRef}
          className={styles.rope}
          label="Strands of gold, champagne, bronze and white silk winding into one rope"
        />

        <div className={`${styles.words} mx-auto w-full max-w-[76rem] px-5 sm:px-8`}>
          <ol className={styles.beats}>
            {beats.map((item, index) => (
              <li
                key={item.name}
                data-rope-beat
                data-state={index === beat ? "now" : index < beat ? "past" : "next"}
                className={styles.beat}
              >
                {index === 0 ? (
                  <h2 id="rope-title" className={`${styles.title} text-ink`}>
                    One product, wound from many strands
                  </h2>
                ) : (
                  <h3 className={`${styles.title} text-ink`}>{item.name}</h3>
                )}
                <p className="type-lead mt-3 text-muted">{item.line}</p>
              </li>
            ))}
          </ol>

          <ul className={styles.marks} data-rope-marks aria-label="Strands of the rope">
            {beats.slice(0, 6).map((item, index) => (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => goTo(index)}
                  aria-current={index === beat ? "step" : undefined}
                  data-wound={index <= beat}
                  className={styles.mark}
                  style={{ "--thread": item.thread } as CSSProperties}
                >
                  <span className={styles.thread} aria-hidden="true" />
                  <span className={styles.name}>{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
