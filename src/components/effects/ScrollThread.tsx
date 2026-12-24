"use client";

import { useEffect, useRef } from "react";

/** A foil line that fills with page progress. CSS drives it; the script is only for older browsers. */
export function ScrollThread() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (CSS.supports("animation-timeline: scroll()")) return;
    const line = ref.current!;
    const update = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      line.style.transform = `scaleX(${room > 0 ? Math.min(1, window.scrollY / room) : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const sizes = new ResizeObserver(update);
    sizes.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      sizes.disconnect();
    };
  }, []);

  return <span ref={ref} aria-hidden="true" className="scroll-thread" />;
}

export default ScrollThread;
