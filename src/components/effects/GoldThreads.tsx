"use client";

import { useEffect, useRef } from "react";
import { drop, spring, step, wake } from "./motion";

export type ThreadMask = "right" | "full" | "none";

const DRIFT_SECONDS = 5;
const REACH = 170; // how far the pointer is felt
const PUSH = 46;
// A lightly damped spring, so a released thread swings once or twice like a string.
const FREQUENCY = 13;
const DAMPING = 0.32;

/** Stable pseudo-random numbers, so the drawing is the same on every visit. */
const noise = (n: number) => {
  const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

/**
 * Fine gold lines drawn across the parent like silk. They bend from the pointer, ripple on scroll,
 * drift for a few seconds and then rest. Put it inside a `relative isolate overflow-clip` box.
 */
export function GoldThreads({
  className = "",
  density = 26,
  mask = "right",
}: {
  className?: string;
  /** Threads on wide boxes. Narrow boxes get about half. */
  density?: number;
  mask?: ThreadMask;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const context = canvas.getContext("2d");
    if (!context || !("ResizeObserver" in window) || !("IntersectionObserver" in window)) return;
    const ctx = context;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let scale = 1;
    let count = 0;
    let samples = 0;
    let offsets = new Float32Array(0);
    let speeds = new Float32Array(0);
    let age = 0;
    let time = 0;
    let visible = false;
    let pointer: { x: number; y: number } | null = null;
    let ripple = 0;
    let lastScroll = window.scrollY;
    const light = spring(0.72);
    const still = () => reducedMotion.matches;

    function draw() {
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const at = Math.max(0.16, Math.min(0.84, light.value));
      const soft = ctx.createLinearGradient(0, 0, width, 0);
      soft.addColorStop(0, "rgb(201 160 71 / 0.6)");
      soft.addColorStop(at - 0.16, "rgb(201 160 71 / 0.75)");
      soft.addColorStop(at, "rgb(160 116 28)");
      soft.addColorStop(at + 0.16, "rgb(217 183 95 / 0.8)");
      soft.addColorStop(1, "rgb(185 141 53 / 0.7)");
      const foil = ctx.createLinearGradient(0, 0, width, 0);
      foil.addColorStop(0, "#b98d35");
      foil.addColorStop(at - 0.13, "#e3c676");
      foil.addColorStop(at, "#8a661c");
      foil.addColorStop(at + 0.13, "#d9b75f");
      foil.addColorStop(1, "#b98d35");

      const phase = window.scrollY * 0.018;
      for (let i = 0; i < count; i++) {
        const u = i / (count - 1);
        const bright = i % 7 === 3;
        let lastX = 0;
        let lastY = 0;
        ctx.beginPath();
        for (let j = 0; j < samples; j++) {
          const s = j / (samples - 1);
          const x = s * width;
          const y =
            base(u, s) +
            offsets[i * samples + j] +
            ripple * 8 * Math.sin(s * 21 - phase + u * 5);
          if (j === 0) ctx.moveTo(x, y);
          else ctx.quadraticCurveTo(lastX, lastY, (lastX + x) / 2, (lastY + y) / 2);
          lastX = x;
          lastY = y;
        }
        ctx.lineTo(lastX, lastY);
        ctx.lineWidth = bright ? 1.25 : 0.5 + noise(i) * 0.55;
        ctx.globalAlpha = bright ? 0.9 : 0.24 + noise(i + 40) * 0.42;
        ctx.strokeStyle = bright ? foil : soft;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      canvas.dataset.ready = "";
    }

    /** A ribbon of threads: a shared flowing centre line and a spread that crosses over itself. */
    function base(u: number, s: number) {
      const turn = Math.PI * 2;
      const centre =
        0.53 +
        0.17 * Math.sin(turn * (0.86 * s + 0.1) + u * 0.9 + time * 0.55) +
        0.06 * Math.sin(turn * 1.8 * s + u * 2.3 - time * 0.7);
      const fan = 0.52 * Math.sin(turn * 0.66 * s + 0.5 + time * 0.35) + 0.09;
      const own = 0.016 * Math.sin(turn * 2.4 * s + u * 6.1 + time * 0.9);
      return height * (centre + (u - 0.5) * fan + own);
    }

    function swing(dt: number): boolean {
      const decay = Math.exp(-DAMPING * FREQUENCY * dt);
      const damped = FREQUENCY * Math.sqrt(1 - DAMPING * DAMPING);
      const cos = Math.cos(damped * dt);
      const sin = Math.sin(damped * dt);
      const pull = DAMPING * FREQUENCY;
      let busy = false;

      for (let i = 0; i < count; i++) {
        const u = i / (count - 1);
        for (let j = 0; j < samples; j++) {
          const k = i * samples + j;
          let target = 0;
          if (pointer) {
            const s = j / (samples - 1);
            const dx = s * width - pointer.x;
            if (Math.abs(dx) < REACH) {
              const dy = base(u, s) - pointer.y;
              const near = 1 - (dx * dx + dy * dy) / (REACH * REACH);
              if (near > 0) target = near * near * PUSH * Math.tanh(dy / 22);
            }
          }
          const from = offsets[k] - target;
          const velocity = speeds[k];
          if (!target && Math.abs(from) < 0.08 && Math.abs(velocity) < 0.8) {
            offsets[k] = 0;
            speeds[k] = 0;
            continue;
          }
          offsets[k] = target + decay * (from * cos + ((velocity + pull * from) / damped) * sin);
          speeds[k] =
            decay * (velocity * cos - ((velocity * pull + FREQUENCY * FREQUENCY * from) / damped) * sin);
          busy ||= Math.abs(offsets[k] - target) > 0.08 || Math.abs(speeds[k]) > 0.8;
        }
      }
      return busy;
    }

    function tick(dt: number): boolean {
      if (!visible) return false;
      const drifting = age < DRIFT_SECONDS;
      if (drifting) {
        time += dt * (1 - age / DRIFT_SECONDS) ** 2;
        age += dt;
      }
      const swinging = swing(dt);
      const lighting = step(light, 6, dt, 0.002);
      ripple *= Math.exp(-3 * dt);
      if (ripple < 0.02) ripple = 0;
      draw();
      return drifting || swinging || lighting || ripple > 0;
    }

    function resize() {
      const box = wrap.getBoundingClientRect();
      if (!box.width || !box.height) return;
      width = wrap.offsetWidth;
      height = wrap.offsetHeight;
      scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      count = Math.max(2, width < 640 ? Math.round((density * 12) / 26) : density);
      samples = Math.max(28, Math.min(84, Math.round(width / 18)));
      offsets = new Float32Array(count * samples);
      speeds = new Float32Array(count * samples);
      // Reduced motion shows the composition the drift would have come to rest on.
      if (still()) time = DRIFT_SECONDS / 3;
      draw();
      if (visible && !still()) wake(tick);
    }

    function move(event: PointerEvent) {
      if (!visible || still() || event.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      const inside = y > -REACH && y < box.height + REACH && x > -REACH && x < box.width + REACH;
      if (!inside && !pointer) return;
      pointer = inside ? { x, y } : null;
      if (inside) light.target = x / box.width;
      wake(tick);
    }

    function leave() {
      if (!pointer) return;
      pointer = null;
      light.target = 0.72;
      wake(tick);
    }

    function scroll() {
      const delta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      if (!visible || still()) return;
      ripple = Math.min(1, ripple + Math.abs(delta) / 260);
      // A still pointer is now over a different part of the drawing.
      pointer = null;
      wake(tick);
    }

    function motionChanged() {
      drop(tick);
      pointer = null;
      ripple = 0;
      resize();
    }

    const sizes = new ResizeObserver(resize);
    sizes.observe(wrap);
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !still()) wake(tick);
      else drop(tick);
    });
    sight.observe(wrap);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    reducedMotion.addEventListener("change", motionChanged);

    return () => {
      drop(tick);
      sizes.disconnect();
      sight.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("mouseleave", leave);
      reducedMotion.removeEventListener("change", motionChanged);
    };
  }, [density]);

  return (
    <div ref={wrapRef} aria-hidden="true" data-mask={mask} className={`gold-threads ${className}`}>
      <canvas ref={canvasRef} />
    </div>
  );
}

export default GoldThreads;
