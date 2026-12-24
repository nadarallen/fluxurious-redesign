"use client";

import { useEffect, type RefObject } from "react";

/** True while the style sheet is holding this element in place. */
export const isPinned = (element: Element | null) =>
  element !== null && getComputedStyle(element).position === "sticky";

/**
 * Tells a pinned section how tall the header is, and lets it go back to an
 * ordinary section when its content will not fit on the screen (large text,
 * short windows). The style sheet decides everything else.
 */
export function usePinned(
  sectionRef: RefObject<HTMLElement | null>,
  contentRef: RefObject<HTMLElement | null>,
  onChange: () => void,
): void {
  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function fit() {
      frame = 0;
      if (!section || !content) return;
      const header = document.querySelector("body > header");
      if (header instanceof HTMLElement) {
        section.style.setProperty("--header-h", `${header.offsetHeight}px`);
      }
      section.removeAttribute("data-pin");
      // Layout boxes only, so glows and drawings that spill over do not count.
      const boxes = Array.from(content.children as HTMLCollectionOf<HTMLElement>);
      const top = Math.min(...boxes.map((box) => box.offsetTop));
      const bottom = Math.max(...boxes.map((box) => box.offsetTop + box.offsetHeight));
      if (bottom - top > content.clientHeight + 2) {
        section.setAttribute("data-pin", "off");
      }
      onChange();
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(fit);
    };

    schedule();
    document.fonts?.ready.then(schedule);
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
    // onChange only reads refs, so the first one stays good.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionRef, contentRef]);
}
