"use client";

import { useEffect, useRef } from "react";
import { listenCursor, withFinePointer } from "./cursor";
import { drop, snap, spring, step, wake } from "./motion";

/** Physics runs in fixed slices, so the silk has the same shape at 60, 120 or 144 Hz. */
const SLICE = 1 / 120;
const HISTORY = 128; // a little over a second of slices
const POINTS = 24;
const READING = 'p, blockquote, dd, form, input, textarea, select';

const SHADE = [185, 141, 53]; // #b98d35
const GOLD = [201, 160, 71]; // #c9a047
const BRIGHT = [227, 198, 118]; // #e3c676
const SHINE = [244, 230, 184]; // #f4e6b8

const rgba = ([r, g, b]: number[], alpha: number) => `rgba(${r},${g},${b},${alpha.toFixed(3)})`;

// stiffness and drag shape the path, length is in seconds of trail, spread and curl are pixels.
const STRANDS = [
  { stiffness: 520, drag: 34, length: 0.5, spread: 8, wave: 1.1, phase: 0.0, width: 2.1, alpha: 0.95 },
  { stiffness: 300, drag: 24, length: 0.56, spread: -19, wave: 1.5, phase: 1.7, width: 1.5, alpha: 0.8 },
  { stiffness: 210, drag: 20, length: 0.52, spread: 26, wave: 0.9, phase: 3.1, width: 1.1, alpha: 0.65 },
  { stiffness: 420, drag: 27, length: 0.4, spread: -30, wave: 1.9, phase: 4.4, width: 0.9, alpha: 0.6 },
  { stiffness: 150, drag: 18, length: 0.46, spread: 14, wave: 2.3, phase: 5.2, width: 1.3, alpha: 0.5 },
  { stiffness: 620, drag: 40, length: 0.34, spread: 36, wave: 1.3, phase: 2.4, width: 0.7, alpha: 0.55 },
];

interface Strand {
  x: number;
  y: number;
  vx: number;
  vy: number;
  trail: Float32Array;
  px: Float32Array;
  py: Float32Array;
  reach: number;
}

/**
 * Gold silk drawn out of the pointer: it grows with speed, gathers when the pointer slows and is
 * gone within a second of stopping. Mount once. Mouse and trackpad only.
 */
export function CursorSilk() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(
    () =>
      withFinePointer(() => {
        const canvas = canvasRef.current!;
        const context = canvas.getContext("2d");
        if (!context) return () => {};
        const ctx = context;

        const strands: Strand[] = STRANDS.map(() => ({
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          trail: new Float32Array(HISTORY * 2),
          px: new Float32Array(POINTS),
          py: new Float32Array(POINTS),
          reach: 0,
        }));
        const presence = spring(1); // lowered over text, zero once the pointer is gone
        const left = new Float32Array(POINTS * 2);
        const right = new Float32Array(POINTS * 2);

        let scale = 1;
        let x = 0;
        let y = 0;
        let present = false;
        let newest = 0;
        let pending = 0;
        let clock = 0;
        let dirty: [number, number, number, number] | null = null;

        function resize() {
          scale = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.round(window.innerWidth * scale);
          canvas.height = Math.round(window.innerHeight * scale);
          dirty = null;
        }

        function gather() {
          for (const strand of strands) {
            strand.x = x;
            strand.y = y;
            strand.vx = strand.vy = 0;
            for (let i = 0; i < HISTORY; i++) {
              strand.trail[i * 2] = x;
              strand.trail[i * 2 + 1] = y;
            }
          }
        }

        function slice() {
          newest = (newest + 1) % HISTORY;
          strands.forEach((strand, i) => {
            const { stiffness, drag } = STRANDS[i];
            strand.vx += ((x - strand.x) * stiffness - strand.vx * drag) * SLICE;
            strand.vy += ((y - strand.y) * stiffness - strand.vy * drag) * SLICE;
            strand.x += strand.vx * SLICE;
            strand.y += strand.vy * SLICE;
            strand.trail[newest * 2] = strand.x;
            strand.trail[newest * 2 + 1] = strand.y;
          });
        }

        /** Lays one strand out from its trail, then fans it sideways in proportion to its speed. */
        function shape(strand: Strand, i: number) {
          const { length, spread, wave, phase } = STRANDS[i];
          const { px, py, trail } = strand;
          for (let j = 0; j < POINTS; j++) {
            const back = (j / (POINTS - 1)) * length * 120;
            const whole = Math.floor(back);
            const rest = back - whole;
            const a = ((newest - whole + HISTORY) % HISTORY) * 2;
            const b = ((newest - whole - 1 + HISTORY) % HISTORY) * 2;
            px[j] = trail[a] + (trail[b] - trail[a]) * rest;
            py[j] = trail[a + 1] + (trail[b + 1] - trail[a + 1]) * rest;
          }

          let reach = 0;
          for (let j = 1; j < POINTS; j++) reach += Math.hypot(px[j] - px[j - 1], py[j] - py[j - 1]);
          strand.reach = reach;
          // Nothing leaves the pointer until it moves with some intent.
          const open = Math.min(1, Math.max(0, (reach - 30) / 260));

          // Normals come from the unshifted path, read a few points apart so turns stay smooth.
          for (let j = 0; j < POINTS; j++) {
            const before = Math.max(0, j - 3);
            const after = Math.min(POINTS - 1, j + 3);
            const tx = px[after] - px[before];
            const ty = py[after] - py[before];
            const size = Math.hypot(tx, ty);
            const calm = Math.min(1, size / 40);
            left[j * 2] = size ? (-ty / size) * calm : 0;
            left[j * 2 + 1] = size ? (tx / size) * calm : 0;
          }
          for (let j = 1; j < POINTS; j++) {
            const s = j / (POINTS - 1);
            const swell = Math.sin(Math.PI * Math.min(1, s * 1.15) * 0.82);
            const fan = spread * swell * Math.sin(s * wave * Math.PI + phase + clock * 2.1) * open;
            const curl = 9 * s * open;
            px[j] += left[j * 2] * fan + Math.sin(s * 7 + clock * 3.3 + phase) * curl;
            py[j] += left[j * 2 + 1] * fan + Math.cos(s * 5.5 + clock * 2.7 + phase * 2) * curl;
          }
        }

        function curve(points: Float32Array, from: number, to: number) {
          const direction = to > from ? 1 : -1;
          for (let j = from + direction; j !== to; j += direction) {
            const next = j + direction;
            ctx.quadraticCurveTo(
              points[j * 2],
              points[j * 2 + 1],
              (points[j * 2] + points[next * 2]) / 2,
              (points[j * 2 + 1] + points[next * 2 + 1]) / 2,
            );
          }
          ctx.lineTo(points[to * 2], points[to * 2 + 1]);
        }

        function satin(strand: Strand, i: number, alpha: number) {
          const { px, py } = strand;
          const mid = POINTS >> 1;
          // Run the gradient along whichever chord is longer, so loops keep their colour.
          const end =
            Math.hypot(px[POINTS - 1] - px[0], py[POINTS - 1] - py[0]) >
            Math.hypot(px[mid] - px[0], py[mid] - py[0])
              ? POINTS - 1
              : mid;
          const paint = ctx.createLinearGradient(px[0], py[0], px[end] + 0.01, py[end] + 0.01);
          const shine = 0.14 + ((clock * 0.7 + STRANDS[i].phase / 6) % 1) * 0.68;
          paint.addColorStop(0, rgba(SHADE, alpha));
          paint.addColorStop(shine - 0.13, rgba(GOLD, alpha * 0.9));
          paint.addColorStop(shine, rgba(SHINE, alpha));
          paint.addColorStop(shine + 0.13, rgba(BRIGHT, alpha * 0.9));
          paint.addColorStop(1, rgba(SHADE, 0));
          return paint;
        }

        /** One filled shape per strand: tapered, and free of the beads that stroked segments leave. */
        function thread(strand: Strand, i: number, alpha: number) {
          const { px, py } = strand;
          for (let j = 0; j < POINTS; j++) {
            const before = Math.max(0, j - 1);
            const after = Math.min(POINTS - 1, j + 1);
            const tx = px[after] - px[before];
            const ty = py[after] - py[before];
            const size = Math.hypot(tx, ty) || 1;
            const half = (STRANDS[i].width * (1 - j / (POINTS - 1)) ** 0.8 + 0.18) / 2;
            left[j * 2] = px[j] - (ty / size) * half;
            left[j * 2 + 1] = py[j] + (tx / size) * half;
            right[j * 2] = px[j] + (ty / size) * half;
            right[j * 2 + 1] = py[j] - (tx / size) * half;
          }
          ctx.beginPath();
          ctx.moveTo(left[0], left[1]);
          curve(left, 0, POINTS - 1);
          ctx.lineTo(right[(POINTS - 1) * 2], right[(POINTS - 1) * 2 + 1]);
          curve(right, POINTS - 1, 0);
          ctx.closePath();
          ctx.fillStyle = satin(strand, i, alpha);
          ctx.fill();
        }

        /** A sheer panel between two neighbouring strands. */
        function sheet(a: Strand, b: Strand, alpha: number) {
          for (let j = 0; j < POINTS; j++) {
            left[j * 2] = a.px[j];
            left[j * 2 + 1] = a.py[j];
            right[j * 2] = b.px[j];
            right[j * 2 + 1] = b.py[j];
          }
          ctx.beginPath();
          ctx.moveTo(left[0], left[1]);
          curve(left, 0, POINTS - 1);
          ctx.lineTo(right[(POINTS - 1) * 2], right[(POINTS - 1) * 2 + 1]);
          curve(right, POINTS - 1, 0);
          ctx.closePath();
          ctx.fillStyle = satin(a, 1, alpha);
          ctx.fill();
        }

        function erase() {
          if (!dirty) return;
          const [x0, y0, x1, y1] = dirty;
          ctx.clearRect(x0, y0, x1 - x0, y1 - y0);
          dirty = null;
        }

        function tick(dt: number): boolean {
          clock += dt;
          pending += dt;
          while (pending >= SLICE) {
            slice();
            pending -= SLICE;
          }
          step(presence, present ? 11 : 16, dt, 0.004);

          ctx.setTransform(scale, 0, 0, scale, 0, 0);
          erase();

          let longest = 0;
          let x0 = Infinity;
          let y0 = Infinity;
          let x1 = -Infinity;
          let y1 = -Infinity;
          strands.forEach((strand, i) => {
            shape(strand, i);
            longest = Math.max(longest, strand.reach);
            for (let j = 0; j < POINTS; j++) {
              x0 = Math.min(x0, strand.px[j]);
              y0 = Math.min(y0, strand.py[j]);
              x1 = Math.max(x1, strand.px[j]);
              y1 = Math.max(y1, strand.py[j]);
            }
          });

          const strength = presence.value * Math.min(1, Math.max(0, (longest - 6) / 110));
          if (strength > 0.01) {
            sheet(strands[0], strands[1], strength * 0.13);
            sheet(strands[2], strands[4], strength * 0.07);
            strands.forEach((strand, i) => thread(strand, i, STRANDS[i].alpha * strength));
            dirty = [x0 - 4, y0 - 4, x1 + 4, y1 + 4];
          }

          if (longest > 6 && presence.value > 0.005) return true;
          erase();
          pending = 0;
          return false;
        }

        resize();
        window.addEventListener("resize", resize);
        const stopListening = listenCursor({
          move(nextX, nextY, target) {
            x = nextX;
            y = nextY;
            presence.target = target?.closest(READING) ? 0.35 : 1;
            if (!present) {
              present = true;
              gather();
              snap(presence, presence.target);
            }
            wake(tick);
          },
          hide() {
            if (!present) return;
            present = false;
            presence.target = 0;
            wake(tick);
          },
        });

        return () => {
          stopListening();
          window.removeEventListener("resize", resize);
          drop(tick);
          ctx.setTransform(scale, 0, 0, scale, 0, 0);
          erase();
        };
      }),
    [],
  );

  return <canvas ref={canvasRef} aria-hidden="true" className="cursor-silk" />;
}

export default CursorSilk;
