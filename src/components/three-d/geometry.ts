type Point = {
  x: number;
  y: number;
  nx: number;
  ny: number;
  cornerX: number;
  cornerY: number;
};

type Profile = {
  inset: number;
  z: number;
  radialNormal: number;
  verticalNormal: number;
};

const HALF_WIDTH = 0.92;
const HALF_DEPTH = 0.66;
const HALF_HEIGHT = 0.085;
const BEVEL = 0.034;
const CORNER_RADIUS = 0.17;
const CORNER_SEGMENTS = 8;

export type PlateGeometry = {
  vertices: Float32Array;
  vertexCount: number;
};

export function createPlateGeometry(): PlateGeometry {
  const values: number[] = [];
  const outline = roundedOutline();
  const profiles = bevelProfile();
  const top = ring(outline, BEVEL, HALF_HEIGHT);
  const bottom = ring(outline, BEVEL, -HALF_HEIGHT);

  for (let i = 0; i < outline.length; i += 1) {
    const next = (i + 1) % outline.length;
    vertex([0, 0, HALF_HEIGHT], [0, 0, 1], 0, 0, 0);
    vertex(
      [top[i].x, top[i].y, HALF_HEIGHT],
      [0, 0, 1],
      top[i].x,
      top[i].y,
      0,
    );
    vertex(
      [top[next].x, top[next].y, HALF_HEIGHT],
      [0, 0, 1],
      top[next].x,
      top[next].y,
      0,
    );

    vertex([0, 0, -HALF_HEIGHT], [0, 0, -1], 0, 0, 0);
    vertex(
      [bottom[next].x, bottom[next].y, -HALF_HEIGHT],
      [0, 0, -1],
      bottom[next].x,
      bottom[next].y,
      0,
    );
    vertex(
      [bottom[i].x, bottom[i].y, -HALF_HEIGHT],
      [0, 0, -1],
      bottom[i].x,
      bottom[i].y,
      0,
    );
  }

  const rings = profiles.map((profile) => ring(outline, profile.inset, profile.z));
  for (let layer = 0; layer < profiles.length - 1; layer += 1) {
    const from = profiles[layer];
    const nextProfile = profiles[layer + 1];
    const normalScale = Math.hypot(
      from.radialNormal + nextProfile.radialNormal,
      from.verticalNormal + nextProfile.verticalNormal,
    ) || 1;
    const radialNormal = (from.radialNormal + nextProfile.radialNormal) / normalScale;
    const verticalNormal = (from.verticalNormal + nextProfile.verticalNormal) / normalScale;

    for (let i = 0; i < outline.length; i += 1) {
      const next = (i + 1) % outline.length;
      const a = rings[layer][i];
      const b = rings[layer][next];
      const c = rings[layer + 1][next];
      const d = rings[layer + 1][i];

      // Reversing the perimeter/profile cross product makes the triangles face out from the solid.
      triangle(a, c, b, radialNormal, verticalNormal);
      triangle(a, d, c, radialNormal, verticalNormal);
    }
  }

  return {
    vertices: new Float32Array(values),
    vertexCount: values.length / 9,
  };

  function vertex(
    position: readonly [number, number, number],
    normal: readonly [number, number, number],
    localX: number,
    localY: number,
    brushed: number,
  ): void {
    values.push(
      position[0], position[1], position[2],
      normal[0], normal[1], normal[2],
      localX, localY, brushed,
    );
  }

  function triangle(
    a: Point & { z: number },
    b: Point & { z: number },
    c: Point & { z: number },
    radialNormal: number,
    verticalNormal: number,
  ): void {
    for (const point of [a, b, c]) {
      vertex(
        [point.x, point.y, point.z],
        [point.nx * radialNormal, point.ny * radialNormal, verticalNormal],
        point.x,
        point.y,
        1,
      );
    }
  }
}

function roundedOutline(): Point[] {
  const points: Point[] = [];
  const corners = [
    { x: HALF_WIDTH - CORNER_RADIUS, y: HALF_DEPTH - CORNER_RADIUS, start: 0 },
    { x: -HALF_WIDTH + CORNER_RADIUS, y: HALF_DEPTH - CORNER_RADIUS, start: 90 },
    { x: -HALF_WIDTH + CORNER_RADIUS, y: -HALF_DEPTH + CORNER_RADIUS, start: 180 },
    { x: HALF_WIDTH - CORNER_RADIUS, y: -HALF_DEPTH + CORNER_RADIUS, start: 270 },
  ];

  for (const corner of corners) {
    for (let step = 0; step <= CORNER_SEGMENTS; step += 1) {
      const angle = ((corner.start + (90 * step) / CORNER_SEGMENTS) * Math.PI) / 180;
      const nx = Math.cos(angle);
      const ny = Math.sin(angle);
      points.push({
        x: corner.x + nx * CORNER_RADIUS,
        y: corner.y + ny * CORNER_RADIUS,
        nx,
        ny,
        cornerX: corner.x,
        cornerY: corner.y,
      });
    }
  }
  return points;
}

function ring(outline: Point[], inset: number, z: number): Array<Point & { z: number }> {
  const radius = Math.max(0.012, CORNER_RADIUS - inset);
  return outline.map((point) => {
    return {
      x: point.cornerX + point.nx * radius,
      y: point.cornerY + point.ny * radius,
      z,
      nx: point.nx,
      ny: point.ny,
      cornerX: point.cornerX,
      cornerY: point.cornerY,
    };
  });
}

function bevelProfile(): Profile[] {
  const result: Profile[] = [{ inset: BEVEL, z: HALF_HEIGHT, radialNormal: 0, verticalNormal: 1 }];
  for (let step = 1; step <= 6; step += 1) {
    const angle = (Math.PI * step) / 12;
    result.push({
      inset: BEVEL * (1 - Math.sin(angle)),
      z: HALF_HEIGHT - BEVEL * (1 - Math.cos(angle)),
      radialNormal: Math.sin(angle),
      verticalNormal: Math.cos(angle),
    });
  }
  result.push({ inset: 0, z: -HALF_HEIGHT + BEVEL, radialNormal: 1, verticalNormal: 0 });
  for (let step = 1; step <= 6; step += 1) {
    const angle = (Math.PI * step) / 12;
    result.push({
      inset: BEVEL * Math.sin(angle),
      z: -HALF_HEIGHT + BEVEL * (1 - Math.cos(angle)),
      radialNormal: Math.cos(angle),
      verticalNormal: -Math.sin(angle),
    });
  }
  return result;
}
