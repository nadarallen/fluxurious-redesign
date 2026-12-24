"use client";

import { useEffect, type RefObject } from "react";
import { compileAhead, openContext, type ProgramSource } from "./link";
import { clamp } from "./math";

export type SceneState = {
  progress: number;
  pointerX: number;
  pointerY: number;
  time: number;
  energy: number;
};

export type SceneRenderer = {
  resize(width: number, height: number, pixelRatio: number): void;
  render(state: SceneState): boolean;
  dispose(): void;
};

export type Scene = {
  programs: readonly ProgramSource[];
  /** Slow parts, built one per task before the scene starts so the page stays responsive. */
  models: ReadonlyArray<() => unknown>;
  create(canvas: HTMLCanvasElement): SceneRenderer | null;
};

type SceneRefs = {
  wrapper: RefObject<HTMLElement | null>;
  canvas: RefObject<HTMLCanvasElement | null>;
};

/** Ambient motion runs this long after the last scroll or pointer move, then settles. */
const LIVELY_SECONDS = 4;

/** On phones a matching picture stands in this long, so the page answers touches first. */
const PHONE_WAIT = 2500;

/** Runs `go` at once on large screens; on phones at the first touch or scroll, or after a short wait. */
function whenCalm(go: () => void): () => void {
  if (window.innerWidth >= 768) {
    const timer = window.setTimeout(go, 80);
    return () => window.clearTimeout(timer);
  }
  const events = ["scroll", "pointerdown", "keydown"] as const;
  function stop() {
    window.clearTimeout(timer);
    window.removeEventListener("load", arm);
    for (const name of events) window.removeEventListener(name, run);
  }
  function run() {
    stop();
    go();
  }
  let timer = 0;
  function arm() {
    timer = window.setTimeout(run, window.scrollY > 0 ? 80 : PHONE_WAIT);
  }
  for (const name of events) window.addEventListener(name, run, { passive: true, once: true });
  if (document.readyState === "complete") arm();
  else window.addEventListener("load", arm, { once: true });
  return stop;
}

/**
 * Runs one WebGL scene: starts it near the screen, draws only while something moves, follows
 * the pointer and scroll with a short lag, and says whether WebGL is drawing.
 */
export function useScene3D(
  { wrapper: wrapperRef, canvas: canvasRef }: SceneRefs,
  scene: Scene,
  {
    progressRef,
    ambient = false,
    onChange,
  }: {
    progressRef?: RefObject<number>;
    ambient?: boolean;
    onChange: (state: "live" | "unavailable") => void;
  },
): void {
  useEffect(() => {
    if (!wrapperRef.current || !canvasRef.current) return;
    const wrapper: HTMLElement = wrapperRef.current;
    const canvas: HTMLCanvasElement = canvasRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");

    let renderer: SceneRenderer | null = null;
    let near = false;
    let stopped = false; // disposed, failed or context lost
    let frame = 0;
    let startTimer = 0;
    let stopWaiting: (() => void) | null = null;
    let last = 0;
    let shown = Number.NaN;
    let time = 0;
    let energy = 0;
    let livelyUntil = 0;
    let slowFrames = 0;
    const target = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };

    let live = false;
    function show(visible: boolean) {
      if (visible && live) return;
      live = visible;
      onChange(visible ? "live" : "unavailable");
    }

    function wake() {
      if (!frame && renderer && near && !stopped && !document.hidden) {
        last = 0;
        frame = requestAnimationFrame(draw);
      }
    }

    function enliven() {
      livelyUntil = performance.now() + LIVELY_SECONDS * 1000;
      wake();
    }

    function draw(now: number) {
      frame = 0;
      if (!renderer || stopped || !near || document.hidden) return;
      // A machine that draws 3D without a graphics chip gets the pictures instead of a slideshow.
      if (last) slowFrames = now - last > 90 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames > 14) {
        stopped = true;
        show(false);
        return;
      }
      const delta = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      const still = reduced.matches;
      const goal = still || !progressRef ? 1 : clamp(progressRef.current, 0, 1);
      // Wheel steps arrive in jumps. A short follow turns them into one movement.
      if (Number.isNaN(shown) || still) shown = goal;
      shown += (goal - shown) * (1 - Math.exp(-delta * 11));
      if (Math.abs(goal - shown) < 0.0002) shown = goal;
      const follow = still ? 1 : 1 - Math.exp(-delta * 5);
      if (still) target.x = target.y = 0;
      pointer.x += (target.x - pointer.x) * follow;
      pointer.y += (target.y - pointer.y) * follow;
      const wanted = ambient && !still && now < livelyUntil ? 1 : 0;
      energy += (wanted - energy) * (1 - Math.exp(-delta * 2.2));
      if (energy < 0.004 && !wanted) energy = 0;
      time += delta * energy;

      if (!renderer.render({ progress: shown, pointerX: pointer.x, pointerY: pointer.y, time, energy })) {
        stopped = true;
        show(false);
        return;
      }
      show(true);
      const moving =
        shown !== goal ||
        energy > 0 ||
        wanted > 0 ||
        Math.abs(target.x - pointer.x) > 0.001 ||
        Math.abs(target.y - pointer.y) > 0.001;
      if (moving) frame = requestAnimationFrame(draw);
    }

    function resize() {
      const box = wrapper.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 1.75);
      renderer?.resize(box.width, box.height, ratio);
      wake();
    }

    function prepare() {
      stopWaiting = null;
      if (renderer || stopped) return;
      const gl = openContext(canvas);
      if (!gl) {
        stopped = true;
        show(false);
        return;
      }
      let compiled: () => boolean;
      try {
        compiled = compileAhead(gl, scene.programs);
      } catch {
        stopped = true;
        show(false);
        return;
      }
      const models = [...scene.models];
      const deadline = performance.now() + 8000;
      function step() {
        startTimer = 0;
        if (stopped) return;
        const next = models.shift();
        if (next) next();
        else if (compiled() || performance.now() > deadline) return start();
        startTimer = window.setTimeout(step, next ? 0 : 40);
      }
      startTimer = window.setTimeout(step, 0);
    }

    function start() {
      if (renderer || stopped) return;
      try {
        renderer = scene.create(canvas);
      } catch {
        renderer = null;
      }
      if (!renderer) {
        stopped = true;
        show(false);
        return;
      }
      resize();
      enliven();
    }

    function onPointer(event: PointerEvent) {
      if (!mouse.matches || reduced.matches || !near) return;
      target.x = clamp((event.clientX / window.innerWidth) * 2 - 1, -1, 1);
      target.y = clamp(1 - (event.clientY / window.innerHeight) * 2, -1, 1);
      enliven();
    }

    function onScroll() {
      if (!near) return;
      enliven();
      // The stage writes progress in its own frame, so look again just after it.
      requestAnimationFrame(() => requestAnimationFrame(wake));
    }

    function onLost(event: Event) {
      event.preventDefault();
      stopped = true;
      renderer = null;
      show(false);
    }

    function onRestored() {
      stopped = false;
      prepare();
    }

    const visibility = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near && !renderer && !startTimer && !stopWaiting && !stopped) stopWaiting = whenCalm(prepare);
        if (near) enliven();
      },
      { rootMargin: "300px 0px" },
    );
    const size = new ResizeObserver(resize);
    visibility.observe(wrapper);
    size.observe(wrapper);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", wake);
    reduced.addEventListener("change", wake);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    return () => {
      stopped = true;
      stopWaiting?.();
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
  }, [wrapperRef, canvasRef, scene, progressRef, ambient, onChange]);
}
