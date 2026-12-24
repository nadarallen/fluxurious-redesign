"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Devices3D } from "@/components/three-d/devices/Devices3D";
import { clamp } from "@/lib/scroll";

const screens = [
  { name: "Desktop", detail: "Room for charts, tables and side-by-side work." },
  { name: "Laptop", detail: "Dashboards that stay quick with a keyboard." },
  { name: "Tablet", detail: "Larger targets, made for fingers and a stylus." },
  { name: "Phone", detail: "One clear action per screen, in reach of a thumb." },
];

/** Four gold devices whose interface gathers out of gold dust as the section scrolls into view. */
export function EveryScreen() {
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(1);

  useEffect(() => {
    let frame = 0;
    function measure() {
      frame = 0;
      const box = stageRef.current?.getBoundingClientRect();
      if (!box) return;
      // 0 as the top edge enters the screen, 1 once the whole stage has been in view.
      const travel = Math.min(box.height, window.innerHeight * 0.85);
      progressRef.current = clamp((window.innerHeight * 0.95 - box.top) / travel);
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <section className="overflow-clip bg-paper py-[72px] md:py-28" aria-labelledby="screens-title">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <div className="grid gap-4 md:grid-cols-[7fr_5fr] md:items-end md:gap-12">
          <h2 id="screens-title" className="type-title text-ink" data-reveal>
            One design, every screen
          </h2>
          <p className="type-lead max-w-[40ch] text-muted" data-reveal style={{ "--i": 1 } as CSSProperties}>
            The same buttons, cards and charts settle into place on every device your customers use.
          </p>
        </div>
      </div>
      <div ref={stageRef} className="mx-auto mt-6 h-[17rem] max-w-[96rem] sm:h-[27rem] lg:h-[min(46rem,82svh)]">
        <Devices3D
          progressRef={progressRef}
          className="relative h-full w-full"
          label="A gold desktop monitor, laptop, tablet and phone. Buttons, cards and charts made of gold particles gather on their screens"
        />
      </div>
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {screens.map((screen, index) => (
            <li
              key={screen.name}
              data-reveal
              style={{ "--i": index } as CSSProperties}
              className="border-t border-line-strong pt-4"
            >
              <h3 className="type-card text-ink">{screen.name}</h3>
              <p className="mt-1 text-[0.9375rem] text-muted">{screen.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
