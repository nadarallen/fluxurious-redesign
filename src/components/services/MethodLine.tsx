"use client";

import { useRef } from "react";
import { useScrollRender } from "@/components/about/useScrollRender";
import { clamp } from "@/lib/scroll";

/** Three or five steps on one gold line: across on wide screens, down on small ones. */
export function MethodLine({ steps }: { steps: { title: string; detail: string }[] }) {
  const three = steps.length === 3;
  const inset = three ? "lg:right-[16.6%] lg:left-[16.6%]" : "lg:right-[10%] lg:left-[10%]";
  const ref = useRef<HTMLDivElement>(null);
  const acrossRef = useRef<HTMLSpanElement>(null);
  const downRef = useRef<HTMLSpanElement>(null);

  useScrollRender(ref, ({ rect, viewportHeight, reducedMotion }) => {
    const across = window.matchMedia("(min-width: 64rem)").matches;
    const travel = across ? viewportHeight * 0.4 : rect.height * 0.9;
    const start = viewportHeight * (across ? 0.82 : 0.68);
    const progress = reducedMotion ? 1 : clamp((start - rect.top) / travel);
    if (acrossRef.current) acrossRef.current.style.transform = `scaleX(${progress})`;
    if (downRef.current) downRef.current.style.transform = `scaleY(${progress})`;
    ref.current?.querySelectorAll<HTMLElement>("[data-node]").forEach((node, i) => {
      node.dataset.on = String(progress >= (i / (steps.length - 1)) * 0.98);
    });
  });

  return (
    <div ref={ref} className="relative">
      <span aria-hidden="true" className={`absolute top-5 bottom-10 left-[23px] w-px bg-line-strong/35 lg:top-[23px] lg:bottom-auto lg:h-px lg:w-auto ${inset}`} />
      <span ref={downRef} aria-hidden="true" className="absolute top-5 bottom-10 left-[22px] w-[3px] origin-top rounded-full bg-gold-mid lg:hidden" />
      <span ref={acrossRef} aria-hidden="true" className={`foil absolute top-[22px] hidden h-[3px] origin-left rounded-full lg:block ${inset}`} />
      <ol className={`relative grid gap-10 lg:gap-6 ${three ? "lg:grid-cols-3" : "lg:grid-cols-5"}`}>
        {steps.map((step, index) => (
          <li key={step.title} className="relative pl-[72px] lg:pl-0 lg:text-center">
            <span
              data-node
              data-on="true"
              data-n={index + 1}
              aria-hidden="true"
              className="absolute top-0 left-0 flex h-12 w-12 items-center justify-center rounded-full border border-line-strong bg-canvas font-semibold text-muted tabular-nums before:content-[attr(data-n)] data-[on=true]:border-transparent data-[on=true]:bg-gradient-to-br data-[on=true]:from-[#f4e6b8] data-[on=true]:via-[#d9b75f] data-[on=true]:to-[#b98d35] data-[on=true]:text-ink data-[on=true]:shadow-[0_0_0_6px_rgb(201_160_71/0.18)] lg:static lg:mx-auto"
            />
            <h3 className="type-card pt-2 text-ink lg:mt-6 lg:pt-0">{step.title}</h3>
            <p className="mt-2 text-[0.9375rem] text-muted lg:mx-auto lg:max-w-[24ch]">{step.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
