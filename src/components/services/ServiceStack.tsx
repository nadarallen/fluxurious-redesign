"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The service index beside the service blocks. It marks the block in view and,
 * on wide screens where every block fits, lets the blocks stack as sticky cards.
 * Jumps use plain anchors that sit in normal flow, so they land correctly.
 */
export function ServiceStack({
  items,
  children,
}: {
  items: { slug: string; name: string }[];
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(items[0]?.slug);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const header = document.querySelector("header");
    const anchors = [...root.querySelectorAll<HTMLElement>("[data-anchor]")];
    const cards = [...root.querySelectorAll<HTMLElement>("[data-service]")];
    const wide = window.matchMedia("(min-width: 64rem)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const mark = () => {
      frame = 0;
      let current = anchors[0]?.id;
      for (const anchor of anchors) {
        if (anchor.getBoundingClientRect().top <= window.innerHeight * 0.5) current = anchor.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(mark);
    };

    const layout = () => {
      const headerHeight = header?.offsetHeight ?? 112;
      root.style.setProperty("--header-h", `${headerHeight}px`);
      for (const card of cards) card.removeAttribute("style");
      for (const anchor of anchors) anchor.style.marginTop = "";

      const height = Math.max(...cards.map((card) => card.offsetHeight));
      const fits = cards.every((_, i) => headerHeight + 16 + i * 12 + height + 8 <= window.innerHeight);
      if (wide.matches && !still.matches && fits) {
        cards.forEach((card, i) => {
          const spare = (cards.length - 1 - i) * 12;
          const before = i === 0 ? 0 : (cards.length - i) * 12;
          card.style.position = "sticky";
          card.style.top = `${headerHeight + 16 + i * 12}px`;
          card.style.minHeight = `${height}px`;
          // Equal margins at both ends keep the stepped edges when the stack leaves.
          card.style.marginBottom = `calc(2rem + ${spare}px)`;
          anchors[i].style.marginTop = `-${before}px`;
        });
      }
      schedule();
    };

    layout();
    void document.fonts?.ready.then(layout);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", layout);
    still.addEventListener("change", layout);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", layout);
      still.removeEventListener("change", layout);
    };
  }, []);

  // Keep the marked entry visible in the phone strip without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const delta = link.getBoundingClientRect().left - list.getBoundingClientRect().left;
    list.scrollLeft += delta - (list.clientWidth - link.offsetWidth) / 2;
  }, [active]);

  return (
    <div ref={rootRef} className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
      <nav
        aria-label="Services on this page"
        className="sticky top-[var(--header-h,7rem)] z-20 -mx-5 mb-6 border-b border-line bg-canvas sm:-mx-8 lg:top-[calc(var(--header-h,7rem)+1rem)] lg:mx-0 lg:mb-0 lg:self-start lg:border-b-0 lg:bg-transparent"
      >
        <ul ref={listRef} className="flex gap-2 overflow-x-auto px-5 py-3 sm:px-8 lg:block lg:overflow-visible lg:border-l lg:border-line lg:p-0">
          {items.map((item) => (
            <li key={item.slug} className="shrink-0">
              <a
                href={`#${item.slug}`}
                aria-current={active === item.slug ? "true" : undefined}
                className="relative flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-semibold whitespace-nowrap text-muted transition-colors hover:text-ink aria-[current=true]:border-line-strong aria-[current=true]:bg-tint aria-[current=true]:text-ink lg:rounded-none lg:border-0 lg:py-2 lg:pr-0 lg:pl-5 lg:text-[0.9375rem] lg:whitespace-normal lg:before:absolute lg:before:inset-y-2 lg:before:-left-[2px] lg:before:w-[3px] lg:before:scale-y-0 lg:before:rounded-full lg:before:bg-gold lg:before:transition-transform lg:before:duration-200 motion-reduce:lg:before:transition-none lg:aria-[current=true]:bg-transparent lg:aria-[current=true]:before:scale-y-100"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
