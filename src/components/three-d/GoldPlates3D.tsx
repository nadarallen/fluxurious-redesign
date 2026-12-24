"use client";

import { useEffect, useRef } from "react";
import type { ReactNode, RefObject } from "react";
import { clamp } from "./math";
import { createPlateRenderer, type PlateRenderer } from "./renderer";

type GoldPlates3DProps = {
  progressRef?: RefObject<number>;
  interactive?: boolean;
  className?: string;
  label: string;
  fallback: ReactNode;
};

type IdleDeadlineLike = {
  didTimeout: boolean;
  timeRemaining(): number;
};

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: (deadline: IdleDeadlineLike) => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

const GOLDEN_RATIO = 1.25;
const MAX_LEAN = (10 * Math.PI) / 180;

export function GoldPlates3D({
  progressRef,
  interactive = false,
  className,
  label,
  fallback,
}: GoldPlates3DProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const idleWindow = window as IdleWindow;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerPreference = window.matchMedia("(pointer: fine)");
    let reducedMotion = motionPreference.matches;
    let finePointer = interactive && finePointerPreference.matches;
    let renderer: PlateRenderer | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let nearViewport = false;
    let pageVisible = !document.hidden;
    let contextLost = false;
    let failed = false;
    let disposed = false;
    let frameHandle = 0;
    let idleHandle = 0;
    let idleIsRequest = false;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let lastFrameTime = 0;
    let lastRenderedProgress = Number.NaN;
    let firstGoodFrame = false;

    let targetLeanX = 0;
    let targetLeanY = 0;
    let leanX = 0;
    let leanY = 0;
    let leanVelocityX = 0;
    let leanVelocityY = 0;
    let spin = 0;
    let spinVelocity = 0;
    let dragging = false;
    let previousPointerX = 0;
    let previousPointerTime = 0;

    const clampLeanTarget = (value: number) => clamp(value, -MAX_LEAN, MAX_LEAN);

    function cancelFrame(): void {
      if (frameHandle) {
        cancelAnimationFrame(frameHandle);
        frameHandle = 0;
      }
      lastFrameTime = 0;
    }

    function cancelIdleStart(): void {
      if (!idleHandle) return;
      if (idleIsRequest) idleWindow.cancelIdleCallback?.(idleHandle);
      else window.clearTimeout(idleHandle);
      idleHandle = 0;
    }

    function scheduleFrame(): void {
      if (disposed || failed || contextLost || !renderer || !nearViewport || !pageVisible || frameHandle) return;
      frameHandle = requestAnimationFrame(drawFrame);
    }

    function shouldAnimate(): boolean {
      if (reducedMotion) return false;
      const leanMoving =
        Math.abs(targetLeanX - leanX) > 0.00015 ||
        Math.abs(targetLeanY - leanY) > 0.00015 ||
        Math.abs(leanVelocityX) > 0.00015 ||
        Math.abs(leanVelocityY) > 0.00015;
      return leanMoving || Math.abs(spinVelocity) > 0.001;
    }

    function drawFrame(timestamp: number): void {
      frameHandle = 0;
      if (!renderer || disposed || contextLost || !nearViewport || !pageVisible) return;

      const delta = lastFrameTime === 0 ? 1 / 60 : clamp((timestamp - lastFrameTime) / 1000, 0, 0.05);
      lastFrameTime = timestamp;

      if (!reducedMotion) {
        const spring = (value: number, velocity: number, target: number): [number, number] => {
          const omega = 18;
          const displacement = value - target;
          const decay = Math.exp(-omega * delta);
          const common = velocity + omega * displacement;
          const next = target + (displacement + common * delta) * decay;
          const nextVelocity = (velocity - omega * common * delta) * decay;
          if ((value - target) * (next - target) <= 0) return [target, 0];
          return [next, nextVelocity];
        };
        [leanX, leanVelocityX] = spring(leanX, leanVelocityX, targetLeanX);
        [leanY, leanVelocityY] = spring(leanY, leanVelocityY, targetLeanY);

        if (!dragging && Math.abs(spinVelocity) > 0.001) {
          spin += spinVelocity * delta;
          spinVelocity *= Math.exp(-4.2 * delta);
        } else if (Math.abs(spinVelocity) <= 0.001) {
          spinVelocity = 0;
        }
      } else {
        leanX = 0;
        leanY = 0;
        spin = 0;
        spinVelocity = 0;
      }

      const progress = readProgress();
      if (!renderer.render({ progress, reducedMotion, leanX, leanY, spin })) {
        failRenderer();
        return;
      }
      lastRenderedProgress = progress;

      if (!firstGoodFrame) {
        firstGoodFrame = true;
        canvas.style.opacity = "1";
      }
      if (shouldAnimate()) scheduleFrame();
    }

    function failRenderer(): void {
      failed = true;
      renderer?.dispose();
      renderer = null;
      cancelFrame();
      canvas.style.opacity = "0";
    }

    function readProgress(): number {
      return reducedMotion ? 1 : clamp(progressRef?.current ?? 1, 0, 1);
    }

    function updateSize(): void {
      const bounds = wrapper.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      renderer?.resize(width, height, pixelRatio);
      if (!intersectionObserver) updateProximity();
      scheduleFrame();
      if (nearViewport) startWhenIdle();
    }

    function updateProximity(): void {
      const bounds = wrapper.getBoundingClientRect();
      const wasNearViewport = nearViewport;
      nearViewport =
        bounds.bottom >= -200 &&
        bounds.top <= window.innerHeight + 200 &&
        bounds.right >= 0 &&
        bounds.left <= window.innerWidth;
      if (nearViewport && !wasNearViewport) {
        startWhenIdle();
        scheduleFrame();
      } else if (!nearViewport && wasNearViewport) {
        cancelIdleStart();
        cancelFrame();
      }
    }

    function compile(): void {
      idleHandle = 0;
      if (disposed || failed || contextLost || renderer || !nearViewport || !pageVisible) return;
      try {
        renderer = createPlateRenderer(canvas);
        if (!renderer) {
          failed = true;
          return;
        }
        renderer.resize(width, height, pixelRatio);
        scheduleFrame();
      } catch {
        failed = true;
        canvas.style.opacity = "0";
      }
    }

    function startWhenIdle(): void {
      if (disposed || failed || contextLost || renderer || idleHandle || !nearViewport || !pageVisible) return;
      if (idleWindow.requestIdleCallback) {
        idleIsRequest = true;
        idleHandle = idleWindow.requestIdleCallback(() => compile(), { timeout: 1800 });
      } else {
        idleIsRequest = false;
        idleHandle = window.setTimeout(compile, 450);
      }
    }

    function onScroll(): void {
      if (!intersectionObserver) updateProximity();
      if (nearViewport && pageVisible && progressRef && readProgress() !== lastRenderedProgress) {
        scheduleFrame();
      }
    }

    function onVisibilityChange(): void {
      pageVisible = !document.hidden;
      if (!pageVisible) {
        cancelIdleStart();
        cancelFrame();
      } else if (nearViewport) {
        startWhenIdle();
        scheduleFrame();
      }
    }

    function onMotionPreferenceChange(event: MediaQueryListEvent): void {
      reducedMotion = event.matches;
      canvas.style.transition = reducedMotion ? "none" : "opacity 220ms ease-out";
      if (reducedMotion) {
        targetLeanX = 0;
        targetLeanY = 0;
        leanVelocityX = 0;
        leanVelocityY = 0;
        spinVelocity = 0;
      }
      scheduleFrame();
    }

    function onFinePointerChange(event: MediaQueryListEvent): void {
      finePointer = interactive && event.matches;
      if (!finePointer) {
        dragging = false;
        targetLeanX = 0;
        targetLeanY = 0;
      }
      scheduleFrame();
    }

    function onPointerDown(event: PointerEvent): void {
      if (!finePointer || reducedMotion || event.button !== 0) return;
      dragging = true;
      previousPointerX = event.clientX;
      previousPointerTime = event.timeStamp;
      wrapper.setPointerCapture(event.pointerId);
    }

    function onPointerMove(event: PointerEvent): void {
      if (!finePointer || reducedMotion) return;
      const bounds = wrapper.getBoundingClientRect();
      const pointerX = clamp(((event.clientX - bounds.left) / Math.max(bounds.width, 1)) * 2 - 1, -1, 1);
      const pointerY = clamp(((event.clientY - bounds.top) / Math.max(bounds.height, 1)) * 2 - 1, -1, 1);
      if (!dragging) {
        targetLeanX = clampLeanTarget(-pointerY * MAX_LEAN);
        targetLeanY = clampLeanTarget(pointerX * MAX_LEAN);
      } else {
        const elapsed = Math.max(8, event.timeStamp - previousPointerTime) / 1000;
        const distance = event.clientX - previousPointerX;
        spin += distance * 0.008;
        spinVelocity = clamp((distance * 0.008) / elapsed, -2.6, 2.6);
        previousPointerX = event.clientX;
        previousPointerTime = event.timeStamp;
      }
      scheduleFrame();
    }

    function onPointerEnd(event: PointerEvent): void {
      if (!dragging) return;
      dragging = false;
      if (wrapper.hasPointerCapture(event.pointerId)) wrapper.releasePointerCapture(event.pointerId);
      scheduleFrame();
    }

    function onPointerLeave(): void {
      if (!dragging) {
        targetLeanX = 0;
        targetLeanY = 0;
        scheduleFrame();
      }
    }

    function onContextLost(event: Event): void {
      event.preventDefault();
      contextLost = true;
      renderer = null;
      cancelIdleStart();
      cancelFrame();
      canvas.style.opacity = "0";
      firstGoodFrame = false;
    }

    function onContextRestored(): void {
      contextLost = false;
      failed = false;
      if (nearViewport && pageVisible) startWhenIdle();
    }

    canvas.style.opacity = "0";
    canvas.style.transition = reducedMotion ? "none" : "opacity 220ms ease-out";
    updateSize();

    if ("IntersectionObserver" in window) {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          nearViewport = Boolean(entry?.isIntersecting);
          if (nearViewport) {
            startWhenIdle();
            scheduleFrame();
          } else {
            cancelIdleStart();
            cancelFrame();
          }
        },
        { rootMargin: "200px", threshold: 0 },
      );
      intersectionObserver.observe(wrapper);
    }

    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(wrapper);
    } else {
      window.addEventListener("resize", updateSize, { passive: true });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionPreference.addEventListener("change", onMotionPreferenceChange);
    finePointerPreference.addEventListener("change", onFinePointerChange);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    if (interactive) {
      wrapper.addEventListener("pointerdown", onPointerDown);
      wrapper.addEventListener("pointermove", onPointerMove);
      wrapper.addEventListener("pointerup", onPointerEnd);
      wrapper.addEventListener("pointercancel", onPointerEnd);
      wrapper.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      disposed = true;
      cancelFrame();
      cancelIdleStart();
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      renderer?.dispose();
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
      finePointerPreference.removeEventListener("change", onFinePointerChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      wrapper.removeEventListener("pointerdown", onPointerDown);
      wrapper.removeEventListener("pointermove", onPointerMove);
      wrapper.removeEventListener("pointerup", onPointerEnd);
      wrapper.removeEventListener("pointercancel", onPointerEnd);
      wrapper.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [interactive, progressRef]);

  return (
    <div
      ref={wrapperRef}
      className={className}
      role="img"
      aria-label={label}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "560px",
        minHeight: "280px",
        maxHeight: "480px",
        aspectRatio: `${GOLDEN_RATIO} / 1`,
        overflow: "hidden",
        touchAction: "pan-y",
      }}
    >
      <div style={{ position: "absolute", inset: 0 }}>{fallback}</div>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        tabIndex={-1}
        style={{
          position: "absolute",
          inset: 0,
          display: "block",
          width: "100%",
          height: "100%",
          opacity: 0,
          background:
            "radial-gradient(ellipse at 50% 81%, rgb(60 42 8 / 0.17) 0%, rgb(60 42 8 / 0.08) 25%, transparent 58%)",
        }}
      />
    </div>
  );
}

export default GoldPlates3D;
