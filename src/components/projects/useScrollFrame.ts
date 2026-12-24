"use client";

import { useEffect, type RefObject } from "react";

/**
 * Calls `update` once per frame while the page scrolls or resizes near the element,
 * for ordinary unpinned elements. Under reduced motion it calls `still` instead.
 */
export function useScrollFrame(
  ref: RefObject<HTMLElement | null>,
  update: (element: HTMLElement) => void,
  still: (element: HTMLElement) => void,
): void {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function render() {
      frame = 0;
      if (reduced.matches) still(element!);
      else update(element!);
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(render);
    }

    render();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    reduced.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      reduced.removeEventListener("change", queue);
    };
  }, [ref, update, still]);
}
