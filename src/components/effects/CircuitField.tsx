"use client";

import { useEffect, useRef } from "react";
import { drop, wake } from "./motion";

export type FieldMask = "right" | "full" | "none";

const LIVELY_SECONDS = 5;
const REACH = 190;
const LANE = 10;
/** How far a 45 degree bend moves sideways for each lane, so parallel lanes stay parallel. */
const BEND = Math.tan(Math.PI / 8);

type Trace = { points: Array<[number, number]>; ends: number[]; length: number; bright: boolean };
type Pulse = { trace: number; at: number; speed: number; life: number };
type Chip = { x: number; y: number; w: number; h: number; pins: number };

/** Repeatable numbers, so the board is drawn the same way on every visit. */
function sequence(seed: number) {
  let state = seed;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

/** Lays out buses of parallel traces that run left to right with 45 degree steps. */
function layOut(width: number, height: number): { traces: Trace[]; chips: Chip[] } {
  const random = sequence(77);
  const traces: Trace[] = [];
  const chips: Chip[] = [];
  const buses = width < 640 ? 5 : 8;
  for (let bus = 0; bus < buses; bus += 1) {
    const lanes = 3 + Math.floor(random() * 5);
    let x = -40 + random() * width * (bus % 2 ? 0.5 : 0.12);
    let y = ((bus + 0.35 + random() * 0.3) / buses) * height - (lanes * LANE) / 2;
    const steps: Array<{ x: number; y: number; bend: number }> = [{ x, y, bend: 0 }];
    if (x > 60) chips.push({ x: x - 58, y: y - 14, w: 50, h: (lanes - 1) * LANE + 28, pins: lanes });
    while (x < width + 60) {
      x += 70 + random() * 190;
      const climb = (random() - 0.5) * height * 0.42;
      const next = Math.max(12, Math.min(height - lanes * LANE - 12, y + climb));
      const bend = next > y ? -BEND : BEND;
      steps.push({ x, y, bend });
      x += Math.abs(next - y);
      y = next;
      steps.push({ x, y, bend });
    }
    for (let lane = 0; lane < lanes; lane += 1) {
      const stop = random() < 0.45 ? width * (0.55 + random() * 0.45) : Infinity;
      const points: Array<[number, number]> = [];
      for (const step of steps) {
        const point: [number, number] = [step.x + step.bend * lane * LANE, step.y + lane * LANE];
        const before = points[points.length - 1];
        if (before && point[0] > stop) {
          // End on a pad part of the way along this run.
          const share = (stop - before[0]) / (point[0] - before[0]);
          points.push([stop, before[1] + (point[1] - before[1]) * share]);
          break;
        }
        points.push(point);
      }
      const ends = [0];
      for (let i = 1; i < points.length; i += 1) {
        ends.push(ends[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
      }
      traces.push({ points, ends, length: ends[ends.length - 1], bright: random() < 0.24 });
    }
  }
  return { traces, chips };
}

function placeOn(trace: Trace, distance: number): [number, number] {
  const d = Math.max(0, Math.min(trace.length, distance));
  let i = 1;
  while (i < trace.ends.length - 1 && trace.ends[i] < d) i += 1;
  const from = trace.points[i - 1];
  const to = trace.points[i];
  const span = trace.ends[i] - trace.ends[i - 1] || 1;
  const t = (d - trace.ends[i - 1]) / span;
  return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
}

/**
 * Gold circuit traces behind a section. Signals run along them for a few seconds, then rest;
 * moving the pointer lights the copper around it and sends new signals out from there.
 * Put it inside a `relative isolate overflow-clip` box.
 */
export function CircuitField({ className = "", mask = "right" }: { className?: string; mask?: FieldMask }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!wrapRef.current || !canvasRef.current) return;
    const wrap: HTMLDivElement = wrapRef.current;
    const canvas: HTMLCanvasElement = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const still = document.createElement("canvas");

    let width = 0;
    let height = 0;
    let scale = 1;
    let traces: Trace[] = [];
    let pulses: Pulse[] = [];
    let visible = false;
    let age = 0;
    let sinceAmbient = 0;
    let travelled = 0;
    let glow = 0;
    let glowTarget = 0;
    let turn = 0;
    const pointer = { x: 0, y: 0 };

    function paintStill(chips: Chip[]) {
      still.width = canvas.width;
      still.height = canvas.height;
      const s = still.getContext("2d");
      if (!s) return;
      s.setTransform(scale, 0, 0, scale, 0, 0);
      s.lineJoin = "round";
      for (const trace of traces) {
        s.beginPath();
        trace.points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
        s.strokeStyle = trace.bright ? "rgb(185 141 53 / 0.62)" : "rgb(201 160 71 / 0.36)";
        s.lineWidth = trace.bright ? 1.4 : 1;
        s.stroke();
        for (const [x, y] of [trace.points[0], trace.points[trace.points.length - 1]]) {
          s.beginPath();
          s.arc(x, y, 3.2, 0, Math.PI * 2);
          s.fillStyle = "#fff";
          s.fill();
          s.strokeStyle = "rgb(185 141 53 / 0.75)";
          s.lineWidth = 1.4;
          s.stroke();
        }
      }
      for (const chip of chips) {
        s.fillStyle = "rgb(250 246 234)";
        s.strokeStyle = "rgb(185 141 53 / 0.7)";
        s.lineWidth = 1.2;
        s.beginPath();
        s.roundRect(chip.x, chip.y, chip.w, chip.h, 5);
        s.fill();
        s.stroke();
        s.fillStyle = "rgb(201 160 71 / 0.75)";
        for (let pin = 0; pin < chip.pins; pin += 1) {
          s.fillRect(chip.x + chip.w, chip.y + 12 + pin * LANE, 7, 4);
          s.fillRect(chip.x - 7, chip.y + 12 + pin * LANE, 7, 4);
        }
        s.beginPath();
        s.arc(chip.x + 9, chip.y + 9, 2, 0, Math.PI * 2);
        s.fill();
      }
    }

    function draw() {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(still, 0, 0);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      if (glow > 0.01) {
        const lamp = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, REACH);
        lamp.addColorStop(0, `rgb(150 104 20 / ${(0.95 * glow).toFixed(3)})`);
        lamp.addColorStop(0.45, `rgb(201 160 71 / ${(0.7 * glow).toFixed(3)})`);
        lamp.addColorStop(1, "rgb(201 160 71 / 0)");
        ctx.strokeStyle = lamp;
        ctx.lineWidth = 1.7;
        for (const trace of traces) {
          ctx.beginPath();
          trace.points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.stroke();
        }
      }

      for (const pulse of pulses) {
        const trace = traces[pulse.trace];
        const direction = Math.sign(pulse.speed);
        const strength = Math.min(1, pulse.life * 2.4);
        for (let k = 0; k < 9; k += 1) {
          const [ax, ay] = placeOn(trace, pulse.at - direction * k * 9);
          const [bx, by] = placeOn(trace, pulse.at - direction * (k + 1) * 9);
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.strokeStyle = `rgb(176 124 26 / ${(strength * (1 - k / 9) * 0.95).toFixed(3)})`;
          ctx.lineWidth = 2.6 - k * 0.17;
          ctx.stroke();
        }
        const [x, y] = placeOn(trace, pulse.at);
        const halo = ctx.createRadialGradient(x, y, 0, x, y, 11);
        halo.addColorStop(0, `rgb(236 190 84 / ${(strength * 0.85).toFixed(3)})`);
        halo.addColorStop(1, "rgb(236 190 84 / 0)");
        ctx.fillStyle = halo;
        ctx.fillRect(x - 11, y - 11, 22, 22);
      }
      canvas.dataset.ready = "";
    }

    function send(trace: number, at: number, speed: number, life: number) {
      if (pulses.length < 26) pulses.push({ trace, at, speed, life });
    }

    /** New signals leave from the copper nearest the pointer, one each way. */
    function sendFromPointer() {
      const nearby: Array<{ trace: number; at: number; away: number }> = [];
      traces.forEach((trace, index) => {
        let best = { trace: index, at: 0, away: Infinity };
        for (let i = 1; i < trace.points.length; i += 1) {
          const [ax, ay] = trace.points[i - 1];
          const [bx, by] = trace.points[i];
          const span = trace.ends[i] - trace.ends[i - 1] || 1;
          const t = Math.max(0, Math.min(1, ((pointer.x - ax) * (bx - ax) + (pointer.y - ay) * (by - ay)) / (span * span)));
          const away = Math.hypot(ax + (bx - ax) * t - pointer.x, ay + (by - ay) * t - pointer.y);
          if (away < best.away) best = { trace: index, at: trace.ends[i - 1] + span * t, away };
        }
        if (best.away < 90) nearby.push(best);
      });
      if (!nearby.length) return;
      nearby.sort((a, b) => a.away - b.away);
      const pick = nearby[turn++ % Math.min(5, nearby.length)];
      send(pick.trace, pick.at, 420, 1.1);
      send(pick.trace, pick.at, -420, 1.1);
    }

    function tick(dt: number): boolean {
      if (!visible) return false;
      age += dt;
      if (age < LIVELY_SECONDS) {
        sinceAmbient += dt;
        if (sinceAmbient > 0.34 && traces.length) {
          sinceAmbient = 0;
          turn += 1;
          send((turn * 7) % traces.length, 0, 340 + ((turn * 53) % 160), 3.2);
        }
      }
      glow += (glowTarget - glow) * (1 - Math.exp(-7 * dt));
      if (glowTarget === 0 && glow < 0.01) glow = 0;
      for (const pulse of pulses) {
        pulse.at += pulse.speed * dt;
        pulse.life -= dt;
      }
      pulses = pulses.filter((pulse) => pulse.life > 0 && pulse.at > -80 && pulse.at < traces[pulse.trace].length + 80);
      draw();
      return age < LIVELY_SECONDS || pulses.length > 0 || Math.abs(glow - glowTarget) > 0.01;
    }

    function resize() {
      if (!wrap.offsetWidth || !wrap.offsetHeight) return;
      if (wrap.offsetWidth === width && wrap.offsetHeight === height) return;
      width = wrap.offsetWidth;
      height = wrap.offsetHeight;
      scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      const plan = layOut(width, height);
      traces = plan.traces;
      pulses = [];
      paintStill(plan.chips);
      draw();
      if (visible && !reduced.matches) wake(tick);
    }

    function move(event: PointerEvent) {
      if (!visible || reduced.matches || event.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      const inside = x > 0 && y > 0 && x < box.width && y < box.height;
      if (!inside && glowTarget === 0) return;
      travelled += Math.hypot(x - pointer.x, y - pointer.y);
      pointer.x = x;
      pointer.y = y;
      glowTarget = inside ? 1 : 0;
      if (inside && travelled > 70) {
        travelled = 0;
        sendFromPointer();
      }
      wake(tick);
    }

    function rest() {
      if (glowTarget === 0) return;
      glowTarget = 0;
      wake(tick);
    }

    function motionChanged() {
      drop(tick);
      pulses = [];
      glow = glowTarget = 0;
      draw();
    }

    const sizes = new ResizeObserver(resize);
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduced.matches) wake(tick);
      else drop(tick);
    });
    sizes.observe(wrap);
    sight.observe(wrap);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", rest, { passive: true });
    document.documentElement.addEventListener("mouseleave", rest);
    reduced.addEventListener("change", motionChanged);
    return () => {
      drop(tick);
      sizes.disconnect();
      sight.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", rest);
      document.documentElement.removeEventListener("mouseleave", rest);
      reduced.removeEventListener("change", motionChanged);
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden="true" data-mask={mask} className={`circuit-field ${className}`}>
      <canvas ref={canvasRef} />
    </div>
  );
}
