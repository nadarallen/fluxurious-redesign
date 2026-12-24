"use client";

import Link from "next/link";
import { useRef, useState, type FocusEvent, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { ButtonLink } from "@/components/ui";
import { clamp, range, useStage } from "@/lib/scroll";
import { isPinned, usePinned } from "./usePinned";
import styles from "./reel.module.css";

export type ReelItem = {
  slug: string;
  name: string;
  summary: string;
  categories: string[];
  visual: ReactNode;
};

/** Set to false to drop the pinned reel and use the swipe carousel on large screens too. */
const PIN_REEL = false;
const MAX_TURN = 14;
/** The share of the pinned scroll that holds still at each end. */
const HOLD = 0.04;

export function ProjectReel({ items, pinned = PIN_REEL }: { items: ReelItem[]; pinned?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const scrollRef = useRef(0);
  const [current, setCurrent] = useState(0);
  const last = items.length - 1;

  const slides = () => Array.from(trackRef.current?.children ?? []) as HTMLElement[];

  function setBar(amount: number) {
    if (barRef.current) barRef.current.style.transform = `scaleX(${clamp(amount, 1 / items.length, 1)})`;
  }

  /** The pinned reel: the track follows the scroll and cards turn towards the focus line. */
  function render(scroll: number) {
    scrollRef.current = scroll;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const cards = slides();

    if (!isPinned(stickyRef.current)) {
      track.style.transform = "";
      for (const slide of cards) {
        const card = slide.firstElementChild as HTMLElement;
        card.style.transform = "";
        card.style.removeProperty("--dim");
      }
      readCarousel();
      return;
    }

    viewport.scrollLeft = 0;
    const position = range(scroll, HOLD, 1 - HOLD) * last;
    const width = cards[0].offsetWidth;
    const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : width;
    // The focus line travels, so the first card lines up with the heading's left edge
    // and the last one with the right edge of the counter.
    const head = contentRef.current?.firstElementChild as HTMLElement;
    const inset = parseFloat(getComputedStyle(head).paddingLeft);
    const left = head.offsetLeft + inset;
    const right = head.offsetLeft + head.offsetWidth - inset - width;
    const start = left + (right - left) * (position / last) - cards[0].offsetLeft;
    track.style.transform = `translate3d(${(start - position * step).toFixed(1)}px,0,0)`;
    cards.forEach((slide, index) => {
      const card = slide.firstElementChild as HTMLElement;
      const offset = clamp(index - position, -1, 1);
      const away = Math.abs(offset);
      card.style.transform = `perspective(1400px) rotateY(${(-offset * MAX_TURN).toFixed(2)}deg) scale(${(1 - away * 0.06).toFixed(3)})`;
      card.style.setProperty("--dim", (away * 0.45).toFixed(3));
    });
    setBar((position + 1) / items.length);
    setCurrent(Math.round(position));
  }

  /** The swipe carousel: which card is nearest the middle. */
  function readCarousel() {
    const viewport = viewportRef.current;
    if (!viewport || isPinned(stickyRef.current)) return;
    const middle = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
    let nearest = 0;
    let distance = Infinity;
    slides().forEach((slide, index) => {
      const bounds = slide.getBoundingClientRect();
      const gap = Math.abs(bounds.left + bounds.width / 2 - middle);
      if (gap < distance) {
        distance = gap;
        nearest = index;
      }
    });
    setBar((nearest + 1) / items.length);
    setCurrent(nearest);
  }

  useStage(sectionRef, render);
  usePinned(sectionRef, contentRef, () => render(scrollRef.current));

  function show(index: number) {
    const viewport = viewportRef.current;
    const slide = slides()[clamp(index, 0, last)];
    if (!viewport || !slide) return;
    const bounds = slide.getBoundingClientRect();
    const view = viewport.getBoundingClientRect();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    viewport.scrollBy({
      left: bounds.left + bounds.width / 2 - (view.left + view.width / 2),
      behavior: calm ? "auto" : "smooth",
    });
  }

  // Keyboard users reach a card that is off to the side: scroll the page to bring it in.
  function onFocus(event: FocusEvent<HTMLElement>, index: number) {
    if (!isPinned(stickyRef.current) || !event.target.matches(":focus-visible")) return;
    requestAnimationFrame(() => {
      const section = sectionRef.current;
      if (!section) return;
      const top = section.getBoundingClientRect().top + window.scrollY;
      const distance = section.offsetHeight - window.innerHeight;
      const progress = HOLD + (index / last) * (1 - HOLD * 2);
      window.scrollTo({ top: top + progress * distance, behavior: "instant" });
    });
  }

  const arrow = (direction: -1 | 1) => {
    const off = direction < 0 ? current === 0 : current === last;
    return (
      <button
        type="button"
        className={`${styles.arrow} pressable`}
        aria-label={direction < 0 ? "Previous project" : "Next project"}
        aria-disabled={off}
        onClick={() => !off && show(current + direction)}
      >
        <Icon name={direction < 0 ? "arrow-left" : "arrow-right"} className="h-5 w-5" />
      </button>
    );
  };

  return (
    <section ref={sectionRef} className={`${styles.section} ${pinned ? styles.pinnable : ""} bg-paper`} aria-labelledby="work-title">
      <div ref={stickyRef} className={styles.sticky}>
        <div ref={contentRef} className={styles.content}>
          <div className={`${styles.head} mx-auto w-full max-w-[76rem] px-5 sm:px-8`}>
            <div>
              <h2 id="work-title" className="type-title text-ink">
                Featured projects
              </h2>
              <p className={`${styles.intro} type-lead text-muted`}>
                Representative builds across web, mobile, and backend systems.
              </p>
            </div>
            <div className={styles.status}>
              <p className={styles.counter}>
                <span className="text-ink">{current + 1}</span> / {items.length}
              </p>
              <span className={styles.bar} aria-hidden="true">
                <span ref={barRef} className="foil" style={{ transform: `scaleX(${1 / items.length})` }} />
              </span>
            </div>
          </div>

          <div ref={viewportRef} className={styles.viewport} onScroll={readCarousel}>
            <ul ref={trackRef} className={styles.track}>
              {items.map((item, index) => (
                <li key={item.slug} className={styles.slide} onFocus={(event) => onFocus(event, index)}>
                  <article className={styles.card}>
                    <div className={styles.visual}>{item.visual}</div>
                    <div className={styles.body}>
                      <h3 className="type-card text-ink">
                        <Link href={`/projects/${item.slug}`} className={styles.link} data-cursor="View">
                          {item.name}
                        </Link>
                      </h3>
                      <p className="mt-2 text-muted">{item.summary}</p>
                      <ul className={styles.categories} aria-label="Categories">
                        {item.categories.map((category) => (
                          <li key={category}>{category}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${styles.foot} mx-auto w-full max-w-[76rem] px-5 sm:px-8`}>
            <div className={styles.arrows}>
              {arrow(-1)}
              {arrow(1)}
            </div>
            <ButtonLink href="/projects" variant="secondary">
              All projects
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
