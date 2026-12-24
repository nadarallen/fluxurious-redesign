import { clamp, easeOutCubic, lookAt, multiplyMat4, perspective, rotationZ, translation, type Vec3 } from "../math";
import { ropeFragment, ropeVertex, shadowFragment, shadowVertex } from "./shaders";

const RINGS = 420;
const SIDES = 28;

/** Linear light and shade colors, in the order the strands join. Index 5 is the core. */
const STRANDS: ReadonlyArray<{ color: Vec3; shade: Vec3; beat: number }> = [
  { color: [0.72, 0.42, 0.09], shade: [0.2, 0.09, 0.012], beat: 0 }, // your idea
  { color: [0.86, 0.68, 0.42], shade: [0.36, 0.22, 0.09], beat: 1 }, // design
  { color: [0.95, 0.59, 0.13], shade: [0.34, 0.16, 0.02], beat: 2 }, // frontend
  { color: [0.4, 0.19, 0.03], shade: [0.1, 0.038, 0.005], beat: 3 }, // backend
  { color: [0.95, 0.91, 0.82], shade: [0.46, 0.38, 0.27], beat: 5 }, // cloud
  { color: [0.17, 0.075, 0.02], shade: [0.045, 0.018, 0.005], beat: 4 }, // database
];

/** Where each beat starts. The last entry is where everything pulls tight. */
export const BEATS = [0, 0.13, 0.27, 0.41, 0.55, 0.69, 0.83] as const;

export type RopeState = {
  progress: number;
  pointerX: number;
  pointerY: number;
};

export type RopeRenderer = {
  resize(width: number, height: number, pixelRatio: number): void;
  render(state: RopeState): boolean;
  dispose(): void;
};

type CameraKey = { at: number; x: number; distance: number; height: number; roll: number };

const CAMERA: CameraKey[] = [
  { at: 0, x: -2.4, distance: 4.2, height: 0.5, roll: 0.1 },
  { at: 0.27, x: -1.1, distance: 4.6, height: 0.75, roll: 0.02 },
  { at: 0.55, x: 0.5, distance: 4.3, height: 0.25, roll: -0.07 },
  { at: 0.8, x: 1.4, distance: 4.9, height: 0.6, roll: 0.03 },
  { at: 1, x: 0, distance: 8.4, height: 0.9, roll: 0.3 },
];

export function createRopeRenderer(canvas: HTMLCanvasElement): RopeRenderer | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const rope = link(gl, ropeVertex, ropeFragment);
  const shadow = link(gl, shadowVertex, shadowFragment);
  const tube = tubeMesh();
  const array = gl.createVertexArray();
  const emptyArray = gl.createVertexArray();
  const vertices = gl.createBuffer();
  const indices = gl.createBuffer();
  gl.bindVertexArray(array);
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, tube.vertices, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, tube.indices, gl.STATIC_DRAW);
  gl.bindVertexArray(null);

  const at = (name: string) => gl.getUniformLocation(rope, name);
  const uniforms = {
    viewProjection: at("uViewProjection"),
    strand: at("uStrand"),
    head: at("uHead"),
    tight: at("uTight"),
    pointer: at("uPointer"),
    eye: at("uEye"),
    color: at("uColor"),
    shade: at("uShade"),
    glow: at("uGlow"),
    company: at("uCompany"),
    sweep: at("uSweep"),
  };
  const shadowUniforms = {
    viewProjection: gl.getUniformLocation(shadow, "uViewProjection"),
    reach: gl.getUniformLocation(shadow, "uReach"),
    weight: gl.getUniformLocation(shadow, "uWeight"),
  };

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  let aspect = 1;
  let disposed = false;

  return {
    resize(width, height, pixelRatio) {
      const pixelWidth = Math.max(1, Math.round(width * pixelRatio));
      const pixelHeight = Math.max(1, Math.round(height * pixelRatio));
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      gl.viewport(0, 0, pixelWidth, pixelHeight);
      aspect = pixelWidth / pixelHeight;
    },
    render({ progress, pointerX, pointerY }) {
      if (disposed) return false;
      const tight = smooth(clamp((progress - 0.8) / 0.15, 0, 1));
      const camera = cameraAt(progress);
      const portrait = clamp((1.2 - aspect) / 0.7, 0, 1);
      const distance = camera.distance * (1 + portrait * 0.45);
      const eye: Vec3 = [
        camera.x + pointerX * 0.35,
        camera.height + pointerY * 0.3,
        distance,
      ];
      const view = multiplyMat4(rotationZ(camera.roll * (1 + portrait * 0.6)), lookAt(eye, [camera.x, 0, 0], [0, 1, 0]));
      const lens = perspective((34 * Math.PI) / 180, aspect, 0.1, 60);
      // Lift the rope above the middle so the words below have clear space.
      const lift = translation(0, 0.27 + portrait * 0.08, 0);
      const viewProjection = multiplyMat4(lift, multiplyMat4(lens, view));

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      const heads = STRANDS.map(({ beat }) => {
        const start = beat === 0 ? -0.09 : BEATS[beat] - 0.03;
        return easeInOut(clamp((progress - start) / 0.16, 0, 1));
      });
      const wound = heads.reduce((sum, head) => sum + head, 0);

      gl.depthMask(false);
      gl.disable(gl.CULL_FACE);
      gl.useProgram(shadow);
      gl.bindVertexArray(emptyArray);
      gl.uniformMatrix4fv(shadowUniforms.viewProjection, false, viewProjection);
      gl.uniform1f(shadowUniforms.reach, -9 + heads[0] * 21);
      gl.uniform1f(shadowUniforms.weight, 0.05 + 0.028 * wound);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.depthMask(true);
      gl.enable(gl.CULL_FACE);

      gl.useProgram(rope);
      gl.bindVertexArray(array);
      gl.uniformMatrix4fv(uniforms.viewProjection, false, viewProjection);
      gl.uniform3f(uniforms.eye, eye[0], eye[1], eye[2]);
      gl.uniform1f(uniforms.tight, tight);
      gl.uniform3f(uniforms.pointer, camera.x + pointerX * distance * 0.45, -pointerY * 0.09, -Math.abs(pointerX) * 0.06);
      gl.uniform1f(uniforms.company, clamp((wound - 1) / 3, 0, 1));
      const sweep = clamp((progress - 0.88) / 0.12, 0, 1);
      gl.uniform1f(uniforms.sweep, sweep > 0 && sweep < 1 ? sweep : -1);

      const active = beatAt(progress);
      STRANDS.forEach((strand, index) => {
        if (heads[index] <= 0) return;
        gl.uniform1i(uniforms.strand, index);
        gl.uniform1f(uniforms.head, heads[index]);
        gl.uniform3f(uniforms.color, ...strand.color);
        gl.uniform3f(uniforms.shade, ...strand.shade);
        gl.uniform1f(uniforms.glow, strand.beat === active ? 1 : tight);
        gl.drawElements(gl.TRIANGLES, tube.indices.length, gl.UNSIGNED_SHORT, 0);
      });
      gl.bindVertexArray(null);
      return gl.getError() === gl.NO_ERROR;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      gl.deleteBuffer(vertices);
      gl.deleteBuffer(indices);
      gl.deleteVertexArray(array);
      gl.deleteVertexArray(emptyArray);
      gl.deleteProgram(rope);
      gl.deleteProgram(shadow);
    },
  };
}

export function beatAt(progress: number): number {
  let beat = 0;
  BEATS.forEach((start, index) => {
    if (progress >= start) beat = index;
  });
  return beat;
}

function smooth(value: number): number {
  return value * value * (3 - 2 * value);
}

function easeInOut(value: number): number {
  return value * 0.35 + easeOutCubic(value) * 0.25 + smooth(value) * 0.4;
}

function cameraAt(progress: number): Omit<CameraKey, "at"> {
  const next = Math.max(1, CAMERA.findIndex((key) => key.at >= progress));
  const a = CAMERA[next - 1];
  const b = CAMERA[next];
  const t = smooth(clamp((progress - a.at) / (b.at - a.at), 0, 1));
  const mix = (from: number, to: number) => from + (to - from) * t;
  return {
    x: mix(a.x, b.x),
    distance: mix(a.distance, b.distance),
    height: mix(a.height, b.height),
    roll: mix(a.roll, b.roll),
  };
}

function tubeMesh(): { vertices: Float32Array<ArrayBuffer>; indices: Uint16Array<ArrayBuffer> } {
  const vertices = new Float32Array((RINGS + 1) * (SIDES + 1) * 2);
  const indices = new Uint16Array(RINGS * SIDES * 6);
  let v = 0;
  let i = 0;
  for (let ring = 0; ring <= RINGS; ring += 1) {
    for (let side = 0; side <= SIDES; side += 1) {
      vertices[v++] = ring / RINGS;
      vertices[v++] = (side / SIDES) * Math.PI * 2;
      if (ring === RINGS || side === SIDES) continue;
      const a = ring * (SIDES + 1) + side;
      const b = a + SIDES + 1;
      indices[i++] = a;
      indices[i++] = a + 1;
      indices[i++] = b;
      indices[i++] = b;
      indices[i++] = a + 1;
      indices[i++] = b + 1;
    }
  }
  return { vertices, indices };
}

function link(gl: WebGL2RenderingContext, vertexSource: string, fragmentSource: string): WebGLProgram {
  const program = gl.createProgram();
  const shaders = [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const;
  for (const [type, source] of shaders) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Unable to allocate a WebGL shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) || "WebGL shader compilation failed");
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || "WebGL program link failed");
  }
  return program;
}
