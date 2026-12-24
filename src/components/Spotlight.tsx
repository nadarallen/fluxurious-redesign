"use client";

import { useRef, type HTMLAttributes, type PointerEvent } from "react";

export function Spotlight({
  className = "",
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const cardRef = useRef<HTMLDivElement>(null);

  function moveLight(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    cardRef.current?.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    cardRef.current?.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  }

  function clearLight() {
    cardRef.current?.style.setProperty("--spotlight-x", "-1000px");
    cardRef.current?.style.setProperty("--spotlight-y", "-1000px");
  }

  return (
    <div
      {...props}
      ref={cardRef}
      className={`spotlight-card ${className}`}
      onPointerMove={moveLight}
      onPointerLeave={clearLight}
    >
      {children}
    </div>
  );
}
