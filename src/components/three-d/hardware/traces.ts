import { BOARD } from "./model";

type Point = [number, number];

/**
 * Copper routes for the board, from the processor and memory out to the ports.
 * Straight runs with 45 degree bends, laid in parallel lanes like a real board.
 */
function routes(): Point[][] {
  const list: Point[][] = [];
  const add = (...points: Point[]) => list.push(points);
  for (let i = 0; i < 12; i += 1) {
    // Processor up to the pin header.
    const x = -0.53 + i * 0.046;
    const out = -1.1 + i * 0.129;
    const bend = 0.44 + Math.abs(i - 5.5) * 0.018;
    const reach = Math.abs(out - x);
    add([x, 0.34], [x, bend], [out, Math.min(0.7, bend + reach)], [out, 0.74]);
  }
  for (let i = 0; i < 9; i += 1) {
    // Processor to memory: length-matched bus.
    const y = 0.24 - i * 0.045;
    const wave = i % 2 ? 0.016 : 0;
    add([0.0, y], [0.05, y], [0.07 + wave, y + 0.014], [0.12, y + 0.014], [0.14, y], [0.2, y]);
  }
  for (let i = 0; i < 7; i += 1) {
    // Memory side to the USB ports.
    const y = 0.22 - i * 0.05;
    add([0.53, y], [0.62 + i * 0.012, y], [0.72 + i * 0.012, y + 0.1 - i * 0.012], [0.84, y + 0.1 - i * 0.012]);
  }
  for (let i = 0; i < 6; i += 1) {
    // Network controller to its port.
    const y = -0.4 - i * 0.034;
    add([0.51, y], [0.62, y], [0.66, y - 0.03], [0.8, y - 0.03]);
  }
  for (let i = 0; i < 8; i += 1) {
    // Processor down to the display ports and camera socket.
    const x = -0.52 + i * 0.05;
    const out = i < 4 ? -0.64 + i * 0.045 : -0.36 + (i - 4) * 0.05;
    const drop = -0.3 - Math.abs(i - 3.5) * 0.02;
    add([x, -0.23], [x, drop], [out, drop - Math.abs(out - x)], [out, -0.74]);
  }
  for (let i = 0; i < 5; i += 1) {
    // Power controller in, and across to the processor.
    const y = 0.03 + i * 0.045;
    add([-0.57, y], [-0.7, y], [-0.73, y + 0.03], [-0.84, y + 0.03]);
    const x = -1.08 + i * 0.045;
    add([x, -0.02], [x, -0.24 - i * 0.02], [x - 0.02, -0.26 - i * 0.02], [x - 0.02, -0.72]);
  }
  for (let i = 0; i < 9; i += 1) {
    // A wide bus along the front of the board, under the ports.
    const y = -0.66 - i * 0.026;
    add([0.2 + i * 0.03, -0.62 + i * 0.004], [0.2 + i * 0.03, y + 0.03], [0.23 + i * 0.03, y], [1.18, y], [1.24, y + 0.06], [1.24 + i * 0.008, -0.1]);
  }
  for (let i = 0; i < 6; i += 1) {
    // Radio corner: a stepped run that hugs the edge.
    const y = 0.32 + i * 0.03;
    add([-0.84, y - 0.1], [-0.78 - i * 0.01, y], [-0.68, y], [-0.6 - i * 0.02, y + 0.1], [-0.6 - i * 0.02, 0.56]);
  }
  add([-1.24, 0.6], [-1.24, 0.1], [-1.2, 0.06], [-1.2, -0.6]);
  add([0.2, -0.55], [0.14, -0.55], [0.14, -0.2], [0.02, -0.08]);
  return list;
}

const WIDTH = 2048;

/**
 * Paints the board's top layer. Red is copper, green is distance from the start of
 * its route (used to run light along it), blue is printed white lettering.
 */
export function paintBoard(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = Math.round((WIDTH * BOARD.y) / BOARD.x);
  const context = canvas.getContext("2d");
  if (!context) return canvas;
  const ctx = context;
  const scale = WIDTH / (BOARD.x * 2);
  const at = ([x, y]: Point): Point => [(x + BOARD.x) * scale, (BOARD.y - y) * scale];

  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Ground fill: a fine hatch that only shows when light rakes across it.
  ctx.strokeStyle = "rgb(44,0,0)";
  ctx.lineWidth = 2;
  for (let x = -canvas.height; x < canvas.width; x += 18) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + canvas.height, canvas.height);
    ctx.stroke();
  }

  for (const route of routes()) {
    const points = route.map(at);
    const lengths = points.slice(1).map((point, i) => Math.hypot(point[0] - points[i][0], point[1] - points[i][1]));
    const total = lengths.reduce((sum, length) => sum + length, 0);
    ctx.lineWidth = 15;
    ctx.strokeStyle = "#000";
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.lineWidth = 8;
    let walked = 0;
    lengths.forEach((length, i) => {
      const steps = Math.max(1, Math.ceil(length / 12));
      for (let step = 0; step < steps; step += 1) {
        const from = step / steps;
        const to = (step + 1) / steps;
        const [ax, ay] = points[i];
        const [bx, by] = points[i + 1];
        const place = Math.round(((walked + length * from) / total) * 255);
        ctx.strokeStyle = `rgb(255,${place},0)`;
        ctx.beginPath();
        ctx.moveTo(ax + (bx - ax) * from, ay + (by - ay) * from);
        ctx.lineTo(ax + (bx - ax) * to, ay + (by - ay) * to);
        ctx.stroke();
      }
      walked += length;
    });
    for (const [index, place] of [[0, 0], [points.length - 1, 255]]) {
      const [x, y] = points[index];
      disc(x, y, 11, `rgb(255,${place},0)`);
      disc(x, y, 4.5, "#000");
    }
  }

  // Vias: tiny plated holes scattered over the free areas.
  let seed = 5;
  for (let i = 0; i < 150; i += 1) {
    seed = (seed * 16807) % 2147483647;
    const x = (seed % 1000) / 1000;
    seed = (seed * 16807) % 2147483647;
    const y = (seed % 1000) / 1000;
    disc(Math.round((x * canvas.width) / 32) * 32, Math.round((y * canvas.height) / 32) * 32, 6, `rgb(255,${seed % 256},0)`);
  }

  // Plated mounting holes.
  for (const x of [-1.24, 0.72]) {
    for (const y of [-0.77, 0.77]) {
      const [px, py] = at([x, y]);
      disc(px, py, 52, "rgb(255,128,0)");
      disc(px, py, 30, "#000");
    }
  }
  // Pads around the processor and memory.
  ctx.fillStyle = "rgb(255,0,0)";
  for (let i = 0; i < 14; i += 1) {
    const offset = -0.26 + i * 0.04;
    for (const [x, y, w, h] of [
      [-0.28 + offset, 0.36, 10, 22], [-0.28 + offset, -0.24, 10, 22],
      [-0.58, 0.06 + offset, 22, 10], [0.02, 0.06 + offset, 22, 10],
    ]) {
      const [px, py] = at([x, y]);
      ctx.fillRect(px - w / 2, py - h / 2, w, h);
    }
  }

  ctx.fillStyle = "rgb(0,0,255)";
  ctx.strokeStyle = "rgb(0,0,255)";
  ctx.lineWidth = 3;
  ctx.font = "600 40px sans-serif";
  ctx.fillText("FLUXURIOUS", ...at([0.2, 0.72]));
  ctx.font = "500 24px sans-serif";
  ctx.fillText("SPRINT BOARD  4 WEEKS", ...at([0.2, 0.64]));
  ctx.strokeRect(...at([0.17, 0.32]), 0.38 * scale, 0.52 * scale);
  ctx.strokeRect(...at([-1.13, 0.27]), 0.3 * scale, 0.3 * scale);
  return canvas;

  function disc(x: number, y: number, radius: number, color: string) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
