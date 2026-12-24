// The flat drawing of the sprint plates. It looks through the same camera as the
// WebGL piece (see three-d/renderer.ts and three-d/geometry.ts), so the SVG can
// stand in for the canvas, or sit behind it, without anything moving.
import { lookAt, multiplyMat4, perspective, type Vec3 } from "@/components/three-d/math";

export const HALF_WIDTH = 0.92;
export const HALF_DEPTH = 0.66;
export const HALF_HEIGHT = 0.085;
export const BEVEL = 0.034;
export const CORNER_RADIUS = 0.17;
export const PLATE_GAP = 0.3;
export const GROUND = -0.6;

/** A 1.15 box: with "meet" it behaves like the canvas lens at every aspect. */
export const VIEW_WIDTH = 1150;
export const VIEW_HEIGHT = 1000;

const EYE: Vec3 = [3.35, -4.8, 3.65];
const TARGET: Vec3 = [0, 0, -0.04];

const matrix = multiplyMat4(
  perspective((22 * Math.PI) / 180, VIEW_WIDTH / VIEW_HEIGHT, 0.1, 40),
  lookAt(EYE, TARGET, [0, 0, 1]),
);

export type Point = readonly [number, number];

export function project(x: number, y: number, z: number): Point {
  const w = matrix[3] * x + matrix[7] * y + matrix[11] * z + matrix[15];
  const cx = (matrix[0] * x + matrix[4] * y + matrix[8] * z + matrix[12]) / w;
  const cy = (matrix[1] * x + matrix[5] * y + matrix[9] * z + matrix[13]) / w;
  return [((cx + 1) / 2) * VIEW_WIDTH, ((1 - cy) / 2) * VIEW_HEIGHT];
}

const format = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

export function pathThrough(points: Point[], close = false): string {
  return `M${points.map(format).join("L")}${close ? "Z" : ""}`;
}

/** Points round a rounded rectangle, tagged with the direction each one faces (degrees). */
function outline(inset: number, halfWidth = HALF_WIDTH, halfDepth = HALF_DEPTH) {
  const corner = CORNER_RADIUS;
  const radius = Math.max(0.012, corner - inset);
  const centres = [
    [halfWidth - corner, halfDepth - corner, 0],
    [-halfWidth + corner, halfDepth - corner, 90],
    [-halfWidth + corner, -halfDepth + corner, 180],
    [halfWidth - corner, -halfDepth + corner, 270],
  ];
  return centres.flatMap(([cx, cy, start]) =>
    Array.from({ length: 19 }, (_, step) => {
      const angle = start + step * 5;
      const radians = (angle * Math.PI) / 180;
      return {
        angle,
        x: cx + Math.cos(radians) * radius,
        y: cy + Math.sin(radians) * radius,
      };
    }),
  );
}

export const plateCentre = (plate: number) => (plate - 1.5) * PLATE_GAP;
export const plateTop = (plate: number) => plateCentre(plate) + HALF_HEIGHT;

export function ringPath(z: number, inset: number, scale = 1): string {
  return pathThrough(
    outline(inset).map(({ x, y }) => project(x * scale, y * scale, z)),
    true,
  );
}

/** One wall of a slab: the part of the rim that faces between two directions. */
function wall(from: number, to: number, high: number, low: number): string {
  const rim = outline(0).filter(({ angle }) => angle >= from && angle <= to);
  const upper = rim.map(({ x, y }) => project(x, y, high));
  const lower = rim.map(({ x, y }) => project(x, y, low)).reverse();
  return pathThrough([...upper, ...lower], true);
}

export function slab(plate: number) {
  const top = plateTop(plate);
  const shoulder = top - BEVEL;
  const bottom = plateCentre(plate) - HALF_HEIGHT;
  const rim = outline(0).filter(({ angle }) => angle >= 215 && angle <= 395);
  const lowerEdge = pathThrough(rim.map(({ x, y }) => project(x, y, bottom)));
  const uprights = [rim[0], rim[rim.length - 1]]
    .map(({ x, y }) => pathThrough([project(x, y, shoulder), project(x, y, bottom)]))
    .join("");
  return {
    left: wall(215, 315, shoulder, bottom),
    right: wall(315, 395, shoulder, bottom),
    bevel: ringPath(shoulder, 0),
    top: ringPath(top, BEVEL),
    lowerEdge,
    wire: `${ringPath(top, BEVEL)}${lowerEdge}${uprights}`,
    crest: pathThrough([project(HALF_WIDTH * 0.72, -HALF_DEPTH, shoulder), project(HALF_WIDTH, -HALF_DEPTH * 0.6, shoulder)]),
  };
}

export function line(z: number, ...points: Point[]): string {
  return pathThrough(points.map(([x, y]) => project(x, y, z)));
}

export function box(z: number, cx: number, cy: number, halfWidth: number, halfDepth: number): string {
  return pathThrough(
    [
      project(cx - halfWidth, cy - halfDepth, z),
      project(cx + halfWidth, cy - halfDepth, z),
      project(cx + halfWidth, cy + halfDepth, z),
      project(cx - halfWidth, cy + halfDepth, z),
    ],
    true,
  );
}

export function circle(z: number, cx: number, cy: number, radius: number): string {
  return pathThrough(
    Array.from({ length: 48 }, (_, step) => {
      const angle = (step / 48) * Math.PI * 2;
      return project(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, z);
    }),
    true,
  );
}
