"use client";

import { useEffect, useRef, type RefObject } from "react";

export type ScrollFrame = {
  rect: DOMRect;
  viewportHeight: number;
  reducedMotion: boolean;
};

/**
 * Calls `render` once on mount, then on scroll and resize while the element is
 * near the screen. `render` writes straight to the DOM, never to React state.
 */
export function useScrollRender(
  ref: RefObject<HTMLElement | null>,
  render: (frame: ScrollFrame) => void,
): void {
  const renderRef = useRef(render);

  useEffect(() => {
    renderRef.current = render;
  }, [render]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let near = true;
    let frame = 0;

    const draw = () => {
      frame = 0;
      renderRef.current({
        rect: element.getBoundingClientRect(),
        viewportHeight: window.innerHeight,
        reducedMotion: motion.matches,
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onScroll = () => {
      if (near && !motion.matches) schedule();
    };

    // The last call on the way out leaves the finished or starting state behind.
    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      schedule();
    });
    observer.observe(element);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    draw();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [ref]);
}
