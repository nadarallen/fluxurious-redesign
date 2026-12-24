import { SCREENS, type DeviceName } from "./model";

/** x across, z up, layer in front of the glass, group, order of arrival, seed, brightness, size */
export const PARTICLE_FLOATS = 8;

function scatter(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

/** Draws interface pieces as dots. Units are the scene's own; origin at the centre of the screen. */
class Sketch {
  readonly values: number[] = [];
  private readonly random: () => number;
  layer = 0.02;
  order = 0;

  constructor(private readonly group: number, private readonly gap: number) {
    this.random = scatter(group * 97 + 13);
  }

  dot(x: number, z: number, bright = 0.8, size = 1) {
    this.values.push(x, z, this.layer, this.group, Math.min(1, this.order + this.random() * 0.12), this.random(), bright, size * this.gap * 88);
  }

  line(x0: number, z0: number, x1: number, z1: number, bright = 0.8, size = 1) {
    const steps = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / this.gap));
    for (let i = 0; i <= steps; i += 1) this.dot(x0 + ((x1 - x0) * i) / steps, z0 + ((z1 - z0) * i) / steps, bright, size);
  }

  /** Left, top, width, height. */
  frame(x: number, z: number, w: number, h: number, r = 0.03, bright = 0.75) {
    const c = Math.min(r, w / 2, h / 2);
    this.line(x + c, z, x + w - c, z, bright);
    this.line(x + c, z - h, x + w - c, z - h, bright);
    this.line(x, z - c, x, z - h + c, bright);
    this.line(x + w, z - c, x + w, z - h + c, bright);
    this.arc(x + w - c, z - c, c, 0, 1, bright);
    this.arc(x + c, z - c, c, 1, 2, bright);
    this.arc(x + c, z - h + c, c, 2, 3, bright);
    this.arc(x + w - c, z - h + c, c, 3, 4, bright);
  }

  /** Quarter turns from `from` to `to`. */
  arc(x: number, z: number, r: number, from: number, to: number, bright = 0.8, size = 1) {
    const sweep = ((to - from) * Math.PI) / 2;
    const steps = Math.max(2, Math.round((r * sweep) / this.gap));
    for (let i = 0; i <= steps; i += 1) {
      const angle = (from * Math.PI) / 2 + (sweep * i) / steps;
      this.dot(x + Math.cos(angle) * r, z + Math.sin(angle) * r, bright, size);
    }
  }

  fill(x: number, z: number, w: number, h: number, r = 0.02, bright = 1, spread = 1) {
    const gap = this.gap * spread;
    const columns = Math.max(1, Math.round(w / gap));
    const rows = Math.max(1, Math.round(h / gap));
    for (let j = 0; j <= rows; j += 1) {
      for (let i = 0; i <= columns; i += 1) {
        const px = (i / columns) * w;
        const pz = (j / rows) * h;
        const cx = Math.max(0, r - px, px - (w - r));
        const cz = Math.max(0, r - pz, pz - (h - r));
        if (Math.hypot(cx, cz) <= r + 0.001) this.dot(x + px, z - pz, bright);
      }
    }
  }

  /** Lines of text, shown as strokes. */
  text(x: number, z: number, widths: number[], step: number, bright = 0.55) {
    widths.forEach((width, i) => this.line(x, z - i * step, x + width, z - i * step, bright));
  }

  curve(x: number, z: number, w: number, points: number[], h: number, bright = 1) {
    const steps = Math.round((w / this.gap) * 1.3);
    for (let i = 0; i <= steps; i += 1) {
      const at = (i / steps) * (points.length - 1);
      const k = Math.min(points.length - 2, Math.floor(at));
      const t = at - k;
      const ease = t * t * (3 - 2 * t);
      const y = z + (points[k] + (points[k + 1] - points[k]) * ease) * h;
      this.dot(x + (i / steps) * w, y, bright, 1.25);
      if (i % 5 === 0) for (let below = y - this.gap * 2; below > z; below -= this.gap * 2) this.dot(x + (i / steps) * w, below, 0.28, 0.8);
    }
  }
}

function monitor(group: number) {
  const s = new Sketch(group, 0.0112);
  const [w, h] = SCREENS.monitor;
  const left = -w + 0.1;
  const top = h - 0.09;
  // Navigation
  s.fill(left, top + 0.02, 0.05, 0.05, 0.025);
  s.line(left + 0.09, top - 0.005, left + 0.36, top - 0.005, 0.9);
  for (const x of [0.35, 0.56, 0.77]) s.line(x, top - 0.005, x + 0.13, top - 0.005, 0.55);
  s.fill(w - 0.31, top + 0.035, 0.21, 0.08, 0.04);
  // Headline, text and buttons
  s.order = 0.15;
  s.layer = 0.05;
  s.fill(left, top - 0.19, 0.86, 0.055, 0.01, 0.95);
  s.fill(left, top - 0.3, 0.62, 0.055, 0.01, 0.95);
  s.text(left, top - 0.43, [0.8, 0.74, 0.5], 0.06);
  s.order = 0.3;
  s.layer = 0.09;
  s.fill(left, top - 0.62, 0.32, 0.105, 0.052, 1);
  s.frame(left + 0.38, top - 0.62, 0.3, 0.105, 0.052);
  // Chart card
  s.order = 0.35;
  s.layer = 0.13;
  s.frame(0.02, top - 0.17, w - 0.12, 0.56, 0.05, 0.9);
  s.text(0.09, top - 0.24, [0.28], 0.05, 0.9);
  s.curve(0.09, top - 0.67, w - 0.26, [0.12, 0.3, 0.22, 0.52, 0.44, 0.8, 0.96], 0.36);
  // Three cards
  s.order = 0.55;
  s.layer = 0.06;
  const card = (2 * w - 0.2 - 0.12) / 3;
  for (let i = 0; i < 3; i += 1) {
    const x = left + i * (card + 0.06);
    s.frame(x, top - 0.82, card, 0.44, 0.04);
    if (i === 0) s.arc(x + 0.17, top - 1.03, 0.1, 0.6, 3.9, 1, 1.4);
    if (i === 1) for (let bar = 0; bar < 5; bar += 1) s.fill(x + 0.07 + bar * 0.062, top - 0.93 - (4 - bar) * 0.035, 0.034, 0.07 + bar * 0.035 + 0.06, 0.004, 0.9);
    if (i === 2) s.fill(x + 0.07, top - 0.92, 0.21, 0.21, 0.05, 0.7, 1.4);
    s.text(x + 0.4, top - 0.94, [card - 0.5, card - 0.54, card - 0.6], 0.07);
  }
  return s.values;
}

function laptop(group: number) {
  const s = new Sketch(group, 0.0092);
  const [w, h] = SCREENS.laptop;
  const left = -w + 0.05;
  const top = h - 0.055;
  // Side bar
  s.line(-w + 0.33, top, -w + 0.33, -top, 0.45);
  s.fill(left, top, 0.04, 0.04, 0.02);
  for (let i = 0; i < 6; i += 1) {
    s.dot(left + 0.012, top - 0.14 - i * 0.095, 1, 1.8);
    s.line(left + 0.05, top - 0.14 - i * 0.095, left + (i % 2 ? 0.17 : 0.21), top - 0.14 - i * 0.095, i === 1 ? 1 : 0.5);
  }
  // Figures
  s.order = 0.25;
  s.layer = 0.06;
  for (let i = 0; i < 3; i += 1) {
    const x = -0.4 + i * 0.385;
    s.frame(x, top, 0.35, 0.2, 0.03);
    s.fill(x + 0.04, top - 0.045, 0.13, 0.04, 0.006);
    s.text(x + 0.04, top - 0.14, [0.22], 0.05);
  }
  // Table
  s.order = 0.5;
  s.layer = 0.035;
  s.frame(-0.4, top - 0.26, 1.12, 0.63, 0.03);
  for (let row = 0; row < 5; row += 1) {
    const z = top - 0.33 - row * 0.115;
    s.arc(-0.33, z, 0.018, 0, 4, 1);
    s.line(-0.27, z, 0.02 - (row % 3) * 0.05, z, 0.7);
    s.line(0.14, z, 0.3, z, 0.45);
    if (row % 2) s.frame(0.46, z + 0.03, 0.18, 0.06, 0.03);
    else s.fill(0.46, z + 0.03, 0.18, 0.06, 0.03, 0.95);
  }
  return s.values;
}

function tablet(group: number) {
  const s = new Sketch(group, 0.0088);
  const [w, h] = SCREENS.tablet;
  const left = -w + 0.05;
  const top = h - 0.06;
  const wide = 2 * w - 0.1;
  s.text(left, top, [0.3], 0.05, 1);
  s.arc(w - 0.08, top - 0.005, 0.028, 0, 4, 0.9);
  // Picture with a play button
  s.order = 0.2;
  s.layer = 0.06;
  s.frame(left, top - 0.07, wide, 0.4, 0.04, 0.9);
  s.arc(0, top - 0.27, 0.075, 0, 4, 1, 1.2);
  for (let i = 0; i < 6; i += 1) s.line(-0.022 + i * 0.01, top - 0.27 - 0.036 + i * 0.006, -0.022 + i * 0.01, top - 0.27 + 0.036 - i * 0.006, 1);
  // Progress and tiles
  s.order = 0.45;
  s.layer = 0.03;
  s.line(left, top - 0.55, left + wide, top - 0.55, 0.35);
  s.line(left, top - 0.55, left + wide * 0.62, top - 0.55, 1, 1.6);
  s.fill(left + wide * 0.62 - 0.018, top - 0.532, 0.036, 0.036, 0.018);
  for (let i = 0; i < 4; i += 1) {
    const x = left + (i % 2) * (wide / 2 + 0.02);
    const z = top - 0.63 - Math.floor(i / 2) * 0.245;
    const size = wide / 2 - 0.02;
    s.frame(x, z, size, 0.215, 0.03);
    s.fill(x + 0.035, z - 0.035, 0.07, 0.07, i % 3 ? 0.035 : 0.012, 0.95);
    s.text(x + 0.035, z - 0.15, [size - 0.1, size - 0.18], 0.035);
  }
  return s.values;
}

function phone(group: number) {
  const s = new Sketch(group, 0.0066);
  const [w, h] = SCREENS.phone;
  const left = -w + 0.03;
  const top = h - 0.1;
  const wide = 2 * w - 0.06;
  s.text(left, top, [0.17], 0.04, 1);
  s.arc(w - 0.05, top, 0.018, 0, 4, 0.9);
  // Payment card
  s.order = 0.25;
  s.layer = 0.035;
  s.frame(left, top - 0.045, wide, 0.2, 0.03, 1);
  s.fill(left + 0.03, top - 0.08, 0.045, 0.032, 0.006);
  s.text(left + 0.03, top - 0.165, [0.21, 0.12], 0.035, 0.85);
  // List with switches
  s.order = 0.5;
  s.layer = 0.015;
  for (let i = 0; i < 4; i += 1) {
    const z = top - 0.32 - i * 0.075;
    s.line(left, z, left + (i % 2 ? 0.15 : 0.19), z, 0.65);
    if (i % 2) {
      s.frame(w - 0.115, z + 0.018, 0.085, 0.036, 0.018, 0.7);
      s.fill(w - 0.11, z + 0.012, 0.024, 0.024, 0.012);
    } else s.fill(w - 0.115, z + 0.018, 0.085, 0.036, 0.018);
  }
  s.order = 0.7;
  s.layer = 0.03;
  s.fill(left, top - 0.63, wide, 0.075, 0.037);
  return s.values;
}

/** Pieces that have left their screens and float in the room. */
function loose(group: number) {
  const s = new Sketch(group, 0.0125);
  s.layer = 0;
  s.order = 0.45;
  // Chart card, upper left
  s.frame(-2.42, 1.98, 0.78, 0.5, 0.05, 1);
  s.text(-2.34, 1.89, [0.26], 0.05, 1);
  s.curve(-2.34, 1.55, 0.62, [0.1, 0.42, 0.3, 0.7, 0.95], 0.26);
  // Switch and slider, upper right
  s.order = 0.6;
  s.frame(1.72, 2.02, 0.34, 0.16, 0.08, 1);
  s.fill(1.91, 2.0, 0.125, 0.125, 0.062);
  s.line(1.72, 1.74, 2.42, 1.74, 0.6);
  s.line(1.72, 1.74, 2.16, 1.74, 1, 1.5);
  s.fill(2.12, 1.78, 0.08, 0.08, 0.04);
  // Pointer
  s.order = 0.75;
  const tip: [number, number] = [-1.62, 1.42];
  const outline: Array<[number, number]> = [[0, 0], [0, -0.21], [0.05, -0.165], [0.085, -0.24], [0.115, -0.225], [0.085, -0.15], [0.15, -0.15], [0, 0]];
  outline.slice(1).forEach(([x, z], i) => s.line(tip[0] + outline[i][0], tip[1] + outline[i][1], tip[0] + x, tip[1] + z, 1, 1.2));
  return s.values;
}

const sketches: Record<DeviceName | "loose", (group: number) => number[]> = { monitor, laptop, tablet, phone, loose };

export function interfaceParticles(names: ReadonlyArray<DeviceName | "loose">, groups: ReadonlyArray<string>) {
  return new Float32Array(names.flatMap((name) => sketches[name](groups.indexOf(name))));
}
