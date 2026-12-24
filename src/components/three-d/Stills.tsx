"use client";

import { useEffect, useState, type RefObject } from "react";
import { clamp } from "./math";

/** Shows the picture that matches the scroll progress, crossfading between them. */
export function Stills({ frames, progressRef, fit }: { frames: string[]; progressRef: RefObject<number>; fit: string }) {
  const [current, setCurrent] = useState(frames.length - 1);

  useEffect(() => {
    let frame = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    function pick() {
      frame = 0;
      const progress = reduced.matches ? 1 : clamp(progressRef.current, 0, 1);
      setCurrent(Math.min(frames.length - 1, Math.floor(progress * frames.length)));
    }
    function queue() {
      // One frame later than the stage, which writes the progress in its own frame.
      if (!frame) frame = requestAnimationFrame(() => (frame = requestAnimationFrame(pick)));
    }
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
    };
  }, [frames, progressRef]);

  return frames.map((source, index) => (
    // eslint-disable-next-line @next/next/no-img-element -- already sized and compressed
    <img
      key={source}
      src={source}
      alt=""
      className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${fit} ${index === current ? "opacity-100" : "opacity-0"}`}
    />
  ));
}
