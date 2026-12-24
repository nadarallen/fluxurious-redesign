"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { clamp } from "../math";
import { createRopeRenderer, type RopeRenderer } from "./renderer";

type SilkRope3DProps = {
  progressRef: RefObject<number>;
  className?: string;
  label: string;
  fallback: ReactNode;
};

/** Draws the silk rope. Purely visual: the story's words live in the page. */
export function SilkRope3D({ progressRef, className, label, fallback }: SilkRope3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapperRef.current || !canvasRef.current) return;
    const wrapper: HTMLDivElement = wrapperRef.current;
    const canvas: HTMLCanvasElement = canvasRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");

    let renderer: RopeRenderer | null = null;
    let near = false;
    let stopped = false; // disposed, failed or context lost
    let frame = 0;
    let startTimer = 0;
    let last = 0;
    let shown = Number.NaN;
    const target = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };

    function show(visible: boolean) {
      canvas.style.opacity = visible ? "1" : "0";
      if (fallbackRef.current) fallbackRef.current.style.visibility = visible ? "hidden" : "visible";
    }

    function wake() {
      if (!frame && renderer && near && !stopped && !document.hidden) {
        last = 0;
        frame = requestAnimationFrame(draw);
      }
    }

    function draw(time: number) {
      frame = 0;
      if (!renderer || stopped || !near || document.hidden) return;
      const delta = last ? Math.min((time - last) / 1000, 0.05) : 1 / 60;
      last = time;
      const goal = reduced.matches ? 1 : clamp(progressRef.current, 0, 1);
      // Wheel steps arrive in jumps. A short follow turns them into one movement.
      if (Number.isNaN(shown) || reduced.matches) shown = goal;
      shown += (goal - shown) * (1 - Math.exp(-delta * 11));
      if (Math.abs(goal - shown) < 0.0002) shown = goal;
      const follow = 1 - Math.exp(-delta * 6);
      pointer.x += (target.x - pointer.x) * follow;
      pointer.y += (target.y - pointer.y) * follow;

      if (!renderer.render({ progress: shown, pointerX: pointer.x, pointerY: pointer.y })) {
        stopped = true;
        show(false);
        return;
      }
      show(true);
      const moving =
        shown !== goal || Math.abs(target.x - pointer.x) > 0.001 || Math.abs(target.y - pointer.y) > 0.001;
      if (moving) frame = requestAnimationFrame(draw);
    }

    function resize() {
      const box = wrapper.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 1.75);
      renderer?.resize(box.width, box.height, ratio);
      wake();
    }

    function start() {
      startTimer = 0;
      if (renderer || stopped) return;
      try {
        renderer = createRopeRenderer(canvas);
      } catch {
        renderer = null;
      }
      if (!renderer) {
        stopped = true;
        return;
      }
      resize();
    }

    function onPointer(event: PointerEvent) {
      if (!mouse.matches || reduced.matches || !near) return;
      target.x = clamp((event.clientX / window.innerWidth) * 2 - 1, -1, 1);
      target.y = clamp(1 - (event.clientY / window.innerHeight) * 2, -1, 1);
      wake();
    }

    function onLost(event: Event) {
      event.preventDefault();
      stopped = true;
      renderer = null;
      show(false);
    }

    function onRestored() {
      stopped = false;
      start();
    }

    const visibility = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near && !renderer && !startTimer) startTimer = window.setTimeout(start, 60);
        wake();
      },
      { rootMargin: "600px 0px" },
    );
    const size = new ResizeObserver(resize);
    visibility.observe(wrapper);
    size.observe(wrapper);
    // The stage writes progress in its own frame, so wake on scroll and follow from there.
    const onScroll = () => {
      wake();
      requestAnimationFrame(() => requestAnimationFrame(wake));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", wake);
    reduced.addEventListener("change", wake);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    return () => {
      stopped = true;
      window.clearTimeout(startTimer);
      cancelAnimationFrame(frame);
      visibility.disconnect();
      size.disconnect();
      renderer?.dispose();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", wake);
      reduced.removeEventListener("change", wake);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
    };
  }, [progressRef]);

  return (
    <div ref={wrapperRef} role="img" aria-label={label} className={className}>
      <div ref={fallbackRef} className="absolute inset-0">
        {fallback}
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full opacity-0 transition-opacity duration-300 motion-reduce:transition-none"
      />
    </div>
  );
}
