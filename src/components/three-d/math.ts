export type Vec3 = readonly [number, number, number];
export type Mat4 = Float32Array<ArrayBuffer>;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function easeOutCubic(value: number): number {
  const t = clamp(value, 0, 1);
  return 1 - (1 - t) ** 3;
}

export function multiplyMat4(a: Mat4, b: Mat4): Mat4 {
  const result = new Float32Array(16);
  for (let column = 0; column < 4; column += 1) {
    for (let row = 0; row < 4; row += 1) {
      result[column * 4 + row] =
        a[row] * b[column * 4] +
        a[4 + row] * b[column * 4 + 1] +
        a[8 + row] * b[column * 4 + 2] +
        a[12 + row] * b[column * 4 + 3];
    }
  }
  return result;
}

export function translation(x: number, y: number, z: number): Mat4 {
  const result = identity();
  result[12] = x;
  result[13] = y;
  result[14] = z;
  return result;
}

export function rotationX(angle: number): Mat4 {
  const result = identity();
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  result[5] = cosine;
  result[6] = sine;
  result[9] = -sine;
  result[10] = cosine;
  return result;
}

export function rotationY(angle: number): Mat4 {
  const result = identity();
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  result[0] = cosine;
  result[2] = -sine;
  result[8] = sine;
  result[10] = cosine;
  return result;
}

export function rotationZ(angle: number): Mat4 {
  const result = identity();
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  result[0] = cosine;
  result[1] = sine;
  result[4] = -sine;
  result[5] = cosine;
  return result;
}

export function perspective(
  fieldOfView: number,
  aspect: number,
  near: number,
  far: number,
): Mat4 {
  const f = 1 / Math.tan(fieldOfView / 2);
  const range = 1 / (near - far);
  const result = new Float32Array(16);
  result[0] = f / aspect;
  result[5] = f;
  result[10] = (far + near) * range;
  result[11] = -1;
  result[14] = 2 * far * near * range;
  return result;
}

export function lookAt(eye: Vec3, target: Vec3, up: Vec3): Mat4 {
  const z = normalize([eye[0] - target[0], eye[1] - target[1], eye[2] - target[2]]);
  const x = normalize([
    up[1] * z[2] - up[2] * z[1],
    up[2] * z[0] - up[0] * z[2],
    up[0] * z[1] - up[1] * z[0],
  ]);
  const y = [
    z[1] * x[2] - z[2] * x[1],
    z[2] * x[0] - z[0] * x[2],
    z[0] * x[1] - z[1] * x[0],
  ];

  return new Float32Array([
    x[0], y[0], z[0], 0,
    x[1], y[1], z[1], 0,
    x[2], y[2], z[2], 0,
    -(x[0] * eye[0] + x[1] * eye[1] + x[2] * eye[2]),
    -(y[0] * eye[0] + y[1] * eye[1] + y[2] * eye[2]),
    -(z[0] * eye[0] + z[1] * eye[1] + z[2] * eye[2]),
    1,
  ]);
}

function identity(): Mat4 {
  return new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1,
  ]);
}

function normalize(vector: Vec3): [number, number, number] {
  const length = Math.hypot(vector[0], vector[1], vector[2]) || 1;
  return [vector[0] / length, vector[1] / length, vector[2] / length];
}
