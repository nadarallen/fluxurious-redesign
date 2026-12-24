"use client";

import { useEffect, useRef, type RefObject } from "react";

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

export function range(value: number, start: number, end: number): number {
  if (start === end) return value < start ? 0 : 1;
  return clamp((value - start) / (end - start));
}

export function easeOutCubic(value: number): number {
  return 1 - (1 - clamp(value)) ** 3;
}

export function smoothstep(value: number): number {
  const progress = clamp(value);
  return progress * progress * (3 - 2 * progress);
}

interface StageSubscriber {
  element: HTMLElement;
  render: (progress: number) => void;
  lastProgress: number | null;
  active: boolean;
  observer: IntersectionObserver | null;
}

const subscribers = new Set<StageSubscriber>();
let frame = 0;

function stopLoopIfIdle() {
  if ([...subscribers].some((subscriber) => subscriber.active)) return;
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
}

function startLoop() {
  if (frame) return;
  frame = requestAnimationFrame(tick);
}

function tick() {
  frame = 0;
  const active = [...subscribers].filter((subscriber) => subscriber.active);
  const updates = active.map((subscriber) => {
    const rect = subscriber.element.getBoundingClientRect();
    const distance = rect.height - window.innerHeight;
    return {
      subscriber,
      progress: distance <= 0 ? (rect.top < 0 ? 1 : 0) : clamp(-rect.top / distance),
    };
  });

  for (const { subscriber, progress } of updates) {
    if (subscriber.lastProgress !== progress) {
      subscriber.lastProgress = progress;
      subscriber.render(progress);
    }
  }

  if (active.length > 0) startLoop();
}

export function useStage(
  ref: RefObject<HTMLElement | null>,
  render: (progress: number) => void,
): void {
  const renderRef = useRef(render);

  useEffect(() => {
    renderRef.current = render;
  }, [render]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const subscriber: StageSubscriber = {
      element,
      render: (progress) => renderRef.current(progress),
      lastProgress: null,
      active: false,
      observer: null,
    };
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (motionPreference.matches) {
      subscriber.render(1);
      return;
    }

    const motionChanged = (event: MediaQueryListEvent) => {
      if (event.matches) {
        subscriber.active = false;
        subscriber.observer?.disconnect();
        subscriber.render(1);
        subscriber.lastProgress = 1;
        stopLoopIfIdle();
      } else {
        subscriber.lastProgress = null;
        subscriber.observer?.observe(element);
      }
    };
    motionPreference.addEventListener("change", motionChanged);

    if ("IntersectionObserver" in window) {
      subscriber.observer = new IntersectionObserver(([entry]) => {
        subscriber.active = entry.isIntersecting;
        if (subscriber.active) startLoop();
        else stopLoopIfIdle();
      });
      subscriber.observer.observe(element);
    } else {
      subscriber.active = true;
      startLoop();
    }

    subscribers.add(subscriber);
    return () => {
      subscribers.delete(subscriber);
      subscriber.observer?.disconnect();
      motionPreference.removeEventListener("change", motionChanged);
      stopLoopIfIdle();
    };
  }, [ref]);
}
