"use client";

import { useRef } from "react";
import { Icon } from "@/components/Icon";
import { PlateStack } from "@/components/about/PlateStack";
import { useScrollRender } from "@/components/about/useScrollRender";
import { GoldPlates3D } from "@/components/three-d/GoldPlates3D";
import { clamp } from "@/lib/scroll";

export interface SprintStep {
  week: string;
  title: string;
  text: string;
  outputs?: string[];
  theme?: string;
  /** What the client reviews that week. */
  review?: string;
}

/**
 * A vertical timeline whose gold line draws with the scroll. The server renders
 * the finished state; the script then follows the reader down the line.
 */
export function SprintTimeline({
  steps,
  companion = false,
}: {
  steps: SprintStep[];
  /** Keeps the four gold plates beside the line on wide screens. */
  companion?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const readoutRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef(1);

  useScrollRender(trackRef, ({ rect, viewportHeight, reducedMotion }) => {
    const track = trackRef.current;
    if (!track || rect.height === 0) return;
    const tip = reducedMotion ? rect.height : viewportHeight * 0.62 - rect.top;
    const progress = clamp(tip / rect.height);
    progressRef.current = progress;
    if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`;

    let reached = 0;
    for (const marker of track.querySelectorAll<HTMLElement>("[data-marker]")) {
      const middle = marker.getBoundingClientRect().top - rect.top + marker.offsetHeight / 2;
      const on = reducedMotion || tip >= middle;
      marker.dataset.on = String(on);
      if (on) reached += 1;
    }
    if (readoutRef.current) {
      readoutRef.current.textContent = `Week ${Math.max(1, reached)} of ${steps.length}`;
    }
  });

  return (
    <div className={companion ? "lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-14" : ""}>
      <div ref={trackRef} className="relative">
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[21px] w-px bg-line-strong/35 md:left-1/2 md:-translate-x-1/2" />
        <span
          ref={fillRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-5 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#e3c676] via-gold-mid to-[#a27a28] md:left-[calc(50%-1.5px)]"
        />
        <ol className="space-y-14 md:space-y-20">
          {steps.map((step, index) => {
            const flipped = index % 2 === 1;
            // "Week 1: Foundation" reads as a figure and a theme.
            const [figure, inlineTheme] = step.week.split(": ");
            const theme = step.theme ?? inlineTheme;
            return (
              <li key={step.week} className="relative grid gap-5 pl-[68px] md:grid-cols-2 md:gap-x-[88px] md:pl-0 lg:gap-x-[76px] xl:gap-x-[104px]">
                <span
                  data-marker
                  data-on="true"
                  data-n={index + 1}
                  aria-hidden="true"
                  className="absolute top-0 left-0 flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-canvas text-base font-semibold text-muted tabular-nums before:content-[attr(data-n)] data-[on=true]:border-transparent data-[on=true]:bg-gradient-to-br data-[on=true]:from-[#f4e6b8] data-[on=true]:via-[#d9b75f] data-[on=true]:to-[#b98d35] data-[on=true]:text-ink data-[on=true]:shadow-[0_0_0_6px_rgb(201_160_71/0.18)] md:left-1/2 md:-translate-x-1/2"
                />

                <div
                  className={`min-w-0 rounded-3xl border border-line bg-canvas p-6 shadow-warm sm:p-7 md:row-start-1 ${
                    flipped ? "md:col-start-2" : "md:col-start-1"
                  }`}
                >
                  <h3 className="type-card text-ink">
                    <span className="sr-only">{step.week}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 text-muted">{step.text}</p>
                  {step.outputs && step.outputs.length > 0 && (
                    <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-[0.9375rem] text-ink">
                      {step.outputs.map((output) => (
                        <li key={output} className="flex items-start gap-3">
                          <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-gold" />
                          <span className="min-w-0">{output}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div
                  className={`min-w-0 md:row-start-1 md:pt-1 ${
                    flipped ? "md:col-start-1 md:text-right" : "md:col-start-2"
                  }`}
                >
                  <p aria-hidden="true" className="hidden font-display text-4xl leading-none font-semibold tracking-tight text-ink md:block xl:text-5xl">
                    {figure}
                  </p>
                  {theme && <p className="hidden text-lg text-gold md:mt-3 md:block">{theme}</p>}
                  {step.review && (
                    <p className={`border-t border-line-strong/50 pt-4 text-muted md:mt-6 md:max-w-[30ch] ${flipped ? "md:ml-auto" : ""}`}>
                      <strong className="font-semibold text-ink">You see</strong> {step.review}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {companion && (
        <div className="hidden lg:block">
          <div className="sticky top-40 motion-reduce:static">
            <GoldPlates3D
              progressRef={progressRef}
              className="h-[22rem] w-full xl:h-[26rem]"
              label="Four stacked plates, one for each sprint week, turning gold as the weeks are finished."
              fallback={<PlateStack idPrefix="timeline-plates" className="h-full w-full" />}
            />
            <p ref={readoutRef} aria-hidden="true" className="mt-2 text-center font-display text-xl font-semibold text-ink tabular-nums">
              Week {steps.length} of {steps.length}
            </p>
            <p className="mt-1 text-center text-sm text-muted">One plate for each finished week.</p>
          </div>
        </div>
      )}
    </div>
  );
}
