"use client";

import { Fragment, useRef } from "react";
import { clamp } from "@/lib/scroll";
import { useScrollRender } from "./useScrollRender";

// Both ends pass 4.5:1 on white: muted (#5c5546) and ink (#17130b).
const MUTED = [92, 85, 70];
const INK = [23, 19, 11];

function mix(amount: number): string {
  const channels = MUTED.map((from, i) => Math.round(from + (INK[i] - from) * amount));
  return `rgb(${channels.join(" ")})`;
}

export function StoryText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useScrollRender(ref, ({ rect, viewportHeight, reducedMotion }) => {
    const spans = textRef.current?.children;
    if (!spans) return;
    // Measured on the full-height column, so it keeps moving while the text is held.
    const travel = viewportHeight * 0.45 + rect.height * 0.5;
    const progress = reducedMotion ? 1 : clamp((viewportHeight * 0.88 - rect.top) / travel);
    const head = progress * (spans.length + 3);
    for (let i = 0; i < spans.length; i += 1) {
      (spans[i] as HTMLElement).style.color = mix(clamp((head - i) / 3));
    }
  });

  return (
    <div ref={ref} className="h-full">
      <p ref={textRef} className={`text-ink lg:sticky lg:top-44 motion-reduce:static ${className}`}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span>{word}</span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
      </p>
    </div>
  );
}
