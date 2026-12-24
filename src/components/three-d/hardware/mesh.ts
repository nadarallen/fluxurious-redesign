/** Small solid-modelling kit: every part of the board and the drone is built from these shapes. */

export const Material = { Gold: 0, Ceramic: 1, Board: 2, Glass: 3, Blur: 4, Light: 5, Brushed: 6 } as const;
type MaterialId = (typeof Material)[keyof typeof Material];
type V3 = [number, number, number];

/** x y z, normal, local u v, material, order of arrival */
export const FLOATS = 10;

type Style = {
  material: MaterialId;
  /** 0 arrives first, 1 last. */
  order?: number;
  /** Turns the part around its own centre before it is placed. */
  angle?: number;
  /** Turns the finished part around the model's vertical axis. */
  turn?: number;
};

export class Mesh {
  private readonly values: number[] = [];

  get count() {
    return this.values.length / FLOATS;
  }

  toArray() {
    return new Float32Array(this.values);
  }

  private vertex(position: V3, normal: V3, u: number, v: number, style: Style) {
    const turn = style.turn ?? 0;
    const c = Math.cos(turn);
    const s = Math.sin(turn);
    this.values.push(
      position[0] * c - position[1] * s, position[0] * s + position[1] * c, position[2],
      normal[0] * c - normal[1] * s, normal[0] * s + normal[1] * c, normal[2],
      u, v, style.material, style.order ?? 0,
    );
  }

  private grid(columns: number, rows: number, at: (i: number, j: number) => [V3, V3], style: Style) {
    for (let j = 0; j < rows; j += 1) {
      for (let i = 0; i < columns; i += 1) {
        const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i, j + 1]];
        for (const [a, b] of corners) {
          const [position, normal] = at(a, b);
          this.vertex(position, normal, position[0], position[1], style);
        }
      }
    }
  }

  /** A box with rounded edges. `half` holds half sizes. */
  box(centre: V3, half: V3, edge: number, style: Style) {
    const b = Math.min(edge, ...half);
    const c = Math.cos(style.angle ?? 0);
    const s = Math.sin(style.angle ?? 0);
    const turned = ([x, y, z]: V3): V3 => [x * c - y * s, x * s + y * c, z];
    for (let axis = 0; axis < 3; axis += 1) {
      for (const sign of [1, -1]) {
        const u = (axis + 1) % 3;
        const v = (axis + 2) % 3;
        const stops = (h: number) => [-h, -(h - b), h - b, h];
        this.grid(3, 3, (i, j) => {
          const point: V3 = [0, 0, 0];
          point[axis] = sign * half[axis];
          point[u] = stops(half[u])[sign > 0 ? i : 3 - i];
          point[v] = stops(half[v])[j];
          const inner = point.map((value, k) => Math.max(-(half[k] - b), Math.min(half[k] - b, value))) as V3;
          const out = point.map((value, k) => value - inner[k]) as V3;
          const length = Math.hypot(...out) || 1;
          const normal = out.map((value) => value / length) as V3;
          const place = turned(inner.map((value, k) => value + normal[k] * b) as V3);
          return [place.map((value, k) => centre[k] + value) as V3, turned(normal)];
        }, style);
      }
    }
    return this;
  }

  /** A slab with round corners that faces -y: the body of a phone, tablet, laptop lid or monitor. */
  panel(centre: V3, half: [number, number], corner: number, depth: number, style: Style) {
    const outline: Array<[number, number, number, number]> = [];
    const arc = 10;
    [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([sx, sz, quarter]) => {
      for (let k = 0; k <= arc; k += 1) {
        const angle = (quarter + k / arc) * (Math.PI / 2);
        const nx = Math.cos(angle);
        const nz = Math.sin(angle);
        outline.push([sx * (half[0] - corner) + nx * corner, sz * (half[1] - corner) + nz * corner, nx, nz]);
      }
    });
    outline.push(outline[0]);
    const b = Math.min(depth, corner) * 0.7;
    // Each ring: how far in from the outline, depth, then how much its normal faces out and along y.
    const rings: Array<[number, number, number, number]> = [[-1, -depth, 0, -1]];
    for (const side of [-1, 1]) {
      for (let k = 0; k <= 4; k += 1) {
        const angle = ((side < 0 ? 4 - k : k) / 4) * (Math.PI / 2);
        rings.push([b * (1 - Math.cos(angle)), side * (depth - b + b * Math.sin(angle)), Math.cos(angle), side * Math.sin(angle)]);
      }
    }
    rings.push([-1, depth, 0, 1]);
    this.grid(outline.length - 1, rings.length - 1, (i, j) => {
      const [x, z, nx, nz] = outline[i];
      const [inset, y, out, along] = rings[j];
      const flat = inset < 0 ? 0 : 1;
      return [
        [centre[0] + flat * (x - nx * inset), centre[1] + y, centre[2] + flat * (z - nz * inset)],
        [nx * out, along, nz * out],
      ];
    }, style);
    return this;
  }

  /** Spins a profile of [radius, height] pairs around a vertical axis. */
  lathe(centre: V3, profile: Array<[number, number]>, segments: number, style: Style) {
    for (let k = 0; k < profile.length - 1; k += 1) {
      const [r0, z0] = profile[k];
      const [r1, z1] = profile[k + 1];
      const length = Math.hypot(r1 - r0, z1 - z0) || 1;
      const out = (z1 - z0) / length;
      const up = -(r1 - r0) / length;
      this.grid(segments, 1, (i, j) => {
        const angle = (i / segments) * Math.PI * 2;
        const [r, z] = j === 0 ? [r0, z0] : [r1, z1];
        return [
          [centre[0] + Math.cos(angle) * r, centre[1] + Math.sin(angle) * r, centre[2] + z],
          [Math.cos(angle) * out, Math.sin(angle) * out, up],
        ];
      }, style);
    }
    return this;
  }

  cylinder(centre: V3, radius: number, height: number, style: Style, segments = 28) {
    const b = Math.min(radius, height) * 0.16;
    return this.lathe(centre, [[0, 0], [radius, 0], [radius, height - b], [radius - b, height], [0, height]], segments, style);
  }

  torus(centre: V3, radius: number, tube: number, style: Style, segments = 56) {
    this.grid(segments, 12, (i, j) => {
      const a = (i / segments) * Math.PI * 2;
      const t = (j / 12) * Math.PI * 2;
      const normal: V3 = [Math.cos(a) * Math.cos(t), Math.sin(a) * Math.cos(t), Math.sin(t)];
      return [
        [
          centre[0] + Math.cos(a) * (radius + tube * Math.cos(t)),
          centre[1] + Math.sin(a) * (radius + tube * Math.cos(t)),
          centre[2] + tube * Math.sin(t),
        ],
        normal,
      ];
    }, style);
    return this;
  }

  ellipsoid(centre: V3, size: V3, style: Style) {
    this.grid(32, 18, (i, j) => {
      const a = (i / 32) * Math.PI * 2;
      const t = (j / 18 - 0.5) * Math.PI;
      const unit: V3 = [Math.cos(a) * Math.cos(t), Math.sin(a) * Math.cos(t), Math.sin(t)];
      const normal = unit.map((value, k) => value / size[k]) as V3;
      const length = Math.hypot(...normal) || 1;
      return [
        unit.map((value, k) => centre[k] + value * size[k]) as V3,
        normal.map((value) => value / length) as V3,
      ];
    }, style);
    return this;
  }

  /** One twisted propeller blade along +x, or -x when mirrored. */
  blade(length: number, mirrored: boolean, style: Style) {
    const place = (i: number, j: number, side: number): V3 => {
      const along = 0.05 + (i / 10) * (length - 0.05);
      const t = i / 10;
      const chord = 0.036 + 0.05 * Math.sin(Math.PI * Math.min(1, t * 1.25 + 0.12)) * (1 - t * 0.45);
      const pitch = 0.5 - 0.34 * t;
      const across = (j - 0.5) * chord;
      const flip = mirrored ? -1 : 1;
      return [flip * along, flip * across * Math.cos(pitch), across * Math.sin(pitch) + side * 0.005];
    };
    for (const side of [1, -1]) {
      this.grid(10, 1, (i, j) => {
        const row = side > 0 ? j : 1 - j;
        const pitch = 0.5 - 0.034 * i;
        const flip = mirrored ? -1 : 1;
        return [place(i, row, side), [0, -Math.sin(pitch) * side * flip, Math.cos(pitch) * side]];
      }, style);
    }
    return this;
  }
}
