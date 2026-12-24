"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export function Tabs({
  items,
}: {
  items: { id: string; label: string; content: ReactNode }[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + items.length) % items.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = items.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Content" className="flex flex-wrap gap-2 border-b border-line">
        {items.map((item, index) => (
          <button
            key={item.id}
            ref={(element) => { tabRefs.current[index] = element; }}
            id={`${baseId}-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            aria-controls={`${baseId}-panel-${item.id}`}
            tabIndex={activeIndex === index ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`relative min-h-12 px-4 font-semibold after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:origin-left after:bg-gold after:transition-transform after:duration-200 ${
              activeIndex === index
                ? "text-ink after:scale-x-100"
                : "text-muted after:scale-x-0 hover:text-ink"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          id={`${baseId}-panel-${item.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${item.id}`}
          tabIndex={0}
          hidden={activeIndex !== index}
          className="pt-6 focus-visible:rounded-xl"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
