import { FLOATS, type Mesh } from "../hardware/mesh";
import { groundFragment, groundVertex } from "../hardware/shaders";
import { frameCheck, linkProgram, once, openContext } from "../link";
import { clamp, lookAt, multiplyMat4, perspective, rotationX, rotationZ, translation, type Mat4, type Vec3 } from "../math";
import type { Scene, SceneRenderer } from "../useScene3D";
import { PARTICLE_FLOATS, interfaceParticles } from "./interface";
import { LAPTOP_DEPTH, SCREENS, deviceNames, keyboardMesh, lidMesh, monitorMesh, phoneMesh, tabletMesh, type DeviceName } from "./model";
import { bodyFragment, bodyVertex, dustFragment, dustVertex } from "./shaders";

export type DeviceView = "all" | "laptop" | "tablet" | "phone";

/** The studio's lights are fixed to this heading, so the scene is turned to face it. */
const HEADING = Math.atan2(0.5719, 0.8203);
const GROUPS = [...deviceNames, "loose"] as const;

/** Where the camera looks, and how much room the scene needs around that point. */
const FRAMING: Record<DeviceView, { target: number; height: number; width: number; rise: number }> = {
  all: { target: 0.95, height: 2.85, width: 5.6, rise: 1.5 },
  laptop: { target: 0.42, height: 1.75, width: 2.3, rise: 2.6 },
  tablet: { target: 0.7, height: 1.75, width: 1.7, rise: 1.5 },
  phone: { target: 0.52, height: 1.35, width: 1.2, rise: 1.3 },
};
const DISTANCE = 9;

type Part = { array: WebGLVertexArrayObject; buffer: WebGLBuffer; count: number };

const ready = (build: () => Mesh) => once(() => build().toArray());
const models = {
  monitor: ready(monitorMesh),
  laptop: ready(lidMesh),
  tablet: ready(tabletMesh),
  phone: ready(phoneMesh),
  keyboard: ready(keyboardMesh),
};
const allDust = once(() => interfaceParticles([...deviceNames, "loose"], GROUPS));

export const devicesScene: Scene = {
  programs: [[bodyVertex, bodyFragment], [dustVertex, dustFragment], [groundVertex, groundFragment]],
  models: [...Object.values(models), allDust],
  create: (canvas) => createDevicesRenderer(canvas, "all"),
};

export function createDevicesRenderer(canvas: HTMLCanvasElement, view: DeviceView): SceneRenderer | null {
  const context = openContext(canvas);
  if (!context) return null;
  const gl = context;
  const body = linkProgram(gl, bodyVertex, bodyFragment);
  const dust = linkProgram(gl, dustVertex, dustFragment);
  const ground = linkProgram(gl, groundVertex, groundFragment);
  const empty = gl.createVertexArray();

  const shown: DeviceName[] = view === "all" ? [...deviceNames] : [view];
  const bodies = new Map<string, Part>(shown.map((name) => [name, uploadMesh(models[name]())]));
  if (shown.includes("laptop")) bodies.set("keyboard", uploadMesh(models.keyboard()));
  const particles = upload(
    view === "all" ? allDust() : interfaceParticles(shown, GROUPS),
    PARTICLE_FLOATS,
    [4, 4],
  );

  const names = (program: WebGLProgram, list: string[]) =>
    Object.fromEntries(list.map((name) => [name, gl.getUniformLocation(program, name)]));
  const b = names(body, ["uModel", "uViewProjection", "uEye", "uAlpha", "uLit"]);
  const d = names(dust, ["uGroups", "uScene", "uViewProjection", "uGather", "uTime", "uEnergy", "uPointer", "uAspect", "uPixels", "uCloud"]);
  const g = names(ground, ["uViewProjection", "uPlace", "uSize", "uWeight"]);

  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const framing = FRAMING[view];
  const eye: Vec3 = [Math.sin(HEADING) * DISTANCE, -Math.cos(HEADING) * DISTANCE, framing.target + framing.rise];
  let viewProjection: Mat4 = new Float32Array(16);
  let aspect = 1;
  let grain = 1;
  let disposed = false;
  const works = frameCheck(gl);

  function upload(values: Float32Array<ArrayBuffer>, floats: number, sizes: number[]): Part {
    const array = gl.createVertexArray();
    const buffer = gl.createBuffer();
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
    let offset = 0;
    sizes.forEach((size, index) => {
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index, size, gl.FLOAT, false, floats * 4, offset * 4);
      offset += size;
    });
    gl.bindVertexArray(null);
    return { array, buffer, count: values.length / floats };
  }

  function uploadMesh(values: Float32Array<ArrayBuffer>) {
    return upload(values, FLOATS, [3, 3, 2, 2]);
  }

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
      const needed = Math.max(framing.height, framing.width / aspect);
      viewProjection = multiplyMat4(
        perspective(2 * Math.atan(needed / 2 / DISTANCE), aspect, 1, 30),
        lookAt(eye, [0, 0, framing.target], [0, 0, 1]),
      );
      grain = (pixelHeight / needed) * DISTANCE * 0.0125;
    },

    render({ progress, pointerX, pointerY, time, energy }) {
      if (disposed) return false;
      const all = view === "all";
      const scene = rotationZ(HEADING + pointerX * 0.07);
      const enter = (index: number) => (all ? smooth(clamp(progress * 3.4 - index * 0.32, 0, 1)) : 1);
      const float = (index: number) => Math.sin(time * 1.1 + index * 1.7) * 0.018;
      const open = all ? smooth(clamp((progress - 0.12) / 0.4, 0, 1)) : 1;
      const lean = 1.52 - open * 1.8;

      // x, y, height of the screen's centre, turn, lean
      const laptopBase = place(scene, all ? -1.42 : 0, all ? -0.75 : -0.1, 0.03 - (1 - enter(1)) * 0.5, all ? 0.3 : 0.42, 0);
      const models: Record<string, Mat4> = {
        monitor: place(scene, 0, 0.75, SCREENS.monitor[1] + 0.56 - (1 - enter(0)) * 0.6, 0, 0),
        keyboard: multiplyMat4(laptopBase, rotationX(-Math.PI / 2)),
        laptop: [laptopBase, translation(0, LAPTOP_DEPTH - 0.01, 0.03), rotationX(lean), translation(0, 0, SCREENS.laptop[1] + 0.03)].reduce(
          (a, c) => multiplyMat4(a, c),
        ),
        tablet: place(scene, all ? 1.8 : 0, all ? -0.35 : 0, 0.76 + float(2) - (1 - enter(2)) * 0.5, all ? -0.3 : -0.4, -0.1),
        phone: place(scene, all ? 1.0 : 0, all ? -1.15 : 0, 0.55 + float(3) - (1 - enter(3)) * 0.5, all ? -0.16 : -0.42, -0.08),
        loose: multiplyMat4(scene, translation(pointerX * 0.05, -0.55, float(4) * 1.5)),
      };
      const alpha: Record<string, number> = {
        monitor: enter(0), keyboard: enter(1), laptop: enter(1), tablet: enter(2), phone: enter(3),
      };
      const gather = all ? clamp((progress - 0.16) / 0.72, 0, 1) : 1;

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.depthMask(false);
      gl.useProgram(ground);
      gl.bindVertexArray(empty);
      gl.uniformMatrix4fv(g.uViewProjection, false, viewProjection);
      const shadow = (name: DeviceName, x: number, y: number, turn: number, size: [number, number], weight: number) => {
        if (!shown.includes(name)) return;
        const c = Math.cos(HEADING);
        const s = Math.sin(HEADING);
        gl.uniform4f(g.uPlace, x * c - y * s, x * s + y * c, 0, HEADING + turn);
        gl.uniform2f(g.uSize, ...size);
        gl.uniform1f(g.uWeight, weight * alpha[name]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
      shadow("monitor", 0, 0.75, 0, [0.75, 0.3], 0.3);
      shadow("laptop", all ? -1.42 : 0, all ? -0.75 : -0.1, all ? 0.3 : 0.42, [0.8, 0.5], 0.42);
      shadow("tablet", all ? 1.8 : 0, all ? -0.35 : 0, -0.3, [0.4, 0.12], 0.26);
      shadow("phone", all ? 1.0 : 0, all ? -1.15 : 0, -0.16, [0.18, 0.1], 0.26);
      gl.depthMask(true);

      gl.useProgram(body);
      gl.uniformMatrix4fv(b.uViewProjection, false, viewProjection);
      gl.uniform3f(b.uEye, ...eye);
      gl.uniform1f(b.uLit, gather);
      for (const [name, part] of bodies) {
        if (alpha[name] <= 0) continue;
        gl.uniformMatrix4fv(b.uModel, false, models[name]);
        gl.uniform1f(b.uAlpha, alpha[name]);
        gl.bindVertexArray(part.array);
        gl.drawArrays(gl.TRIANGLES, 0, part.count);
      }

      // The pointer arrives as a position in the window; the dust needs it on this canvas.
      const box = canvas.getBoundingClientRect();
      const x = ((((pointerX + 1) / 2) * window.innerWidth - box.left) / (box.width || 1)) * 2 - 1;
      const y = 1 - ((((1 - pointerY) / 2) * window.innerHeight - box.top) / (box.height || 1)) * 2;
      const touched = pointerX !== 0 || pointerY !== 0;

      gl.depthMask(false);
      gl.useProgram(dust);
      gl.uniformMatrix4fv(d.uViewProjection, false, viewProjection);
      gl.uniformMatrix4fv(d.uScene, false, scene);
      const matrices = new Float32Array(16 * GROUPS.length);
      GROUPS.forEach((name, index) => matrices.set(models[name], index * 16));
      gl.uniformMatrix4fv(d.uGroups, false, matrices);
      gl.uniform1f(d.uGather, gather);
      gl.uniform1f(d.uTime, time);
      gl.uniform1f(d.uEnergy, energy);
      gl.uniform3f(d.uPointer, x, y, touched ? energy : 0);
      gl.uniform1f(d.uAspect, aspect);
      gl.uniform1f(d.uPixels, grain);
      gl.uniform3f(d.uCloud, 2.7, 1.1, 1.0);
      gl.bindVertexArray(particles.array);
      gl.drawArrays(gl.POINTS, 0, particles.count);
      gl.depthMask(true);
      gl.bindVertexArray(null);
      return works();
    },

    dispose() {
      if (disposed) return;
      disposed = true;
      for (const part of [...bodies.values(), particles]) {
        gl.deleteBuffer(part.buffer);
        gl.deleteVertexArray(part.array);
      }
      gl.deleteVertexArray(empty);
      for (const program of [body, dust, ground]) gl.deleteProgram(program);
    },
  };
}

function place(scene: Mat4, x: number, y: number, z: number, turn: number, lean: number): Mat4 {
  return [scene, translation(x, y, z), rotationZ(turn), rotationX(lean)].reduce((a, c) => multiplyMat4(a, c));
}

function smooth(value: number) {
  return value * value * (3 - 2 * value);
}
