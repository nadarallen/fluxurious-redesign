import { frameCheck, linkProgram, once, openContext } from "../link";
import { clamp, easeOutCubic, lookAt, multiplyMat4, perspective, rotationX, rotationY, rotationZ, translation, type Mat4, type Vec3 } from "../math";
import type { Scene } from "../useScene3D";
import { FLOATS, type Mesh } from "./mesh";
import { BOARD, MOTORS, ROTOR_HEIGHT, blurMesh, boardMesh, chipsMesh, droneMesh, portsMesh, rotorMesh } from "./model";
import { groundFragment, groundVertex, hardwareFragment, hardwareVertex } from "./shaders";
import { paintBoard } from "./traces";

export type HardwareView = "both" | "board" | "drone";

export type HardwareState = {
  progress: number;
  pointerX: number;
  pointerY: number;
  /** Seconds of motion so far, and how lively it is now (0 at rest). */
  time: number;
  energy: number;
};

export type HardwareRenderer = {
  resize(width: number, height: number, pixelRatio: number): void;
  render(state: HardwareState): boolean;
  dispose(): void;
};

type Part = { array: WebGLVertexArrayObject; buffer: WebGLBuffer; count: number };

const EYE: Vec3 = [3.35, -4.8, 3.5];
/** Camera target height and lens for each view. */
const FRAMING: Record<HardwareView, { target: number; lens: number }> = {
  both: { target: 0.24, lens: 30 },
  board: { target: -0.04, lens: 26 },
  drone: { target: -0.1, lens: 26 },
};

const ready = (build: () => Mesh) =>
  once(() => {
    const mesh = build();
    return { values: mesh.toArray(), count: mesh.count };
  });
const models = {
  board: ready(boardMesh),
  chips: ready(chipsMesh),
  ports: ready(portsMesh),
  drone: ready(droneMesh),
  rotor: ready(rotorMesh),
  blur: ready(blurMesh),
};
const boardPicture = once(paintBoard);

export function hardwareScene(view: HardwareView): Scene {
  const board = [models.board, models.chips, models.ports, boardPicture];
  const drone = [models.drone, models.rotor, models.blur];
  return {
    programs: [[hardwareVertex, hardwareFragment], [groundVertex, groundFragment]],
    models: [...(view === "drone" ? [] : board), ...(view === "board" ? [] : drone)],
    create: (canvas) => createHardwareRenderer(canvas, view),
  };
}

export function createHardwareRenderer(canvas: HTMLCanvasElement, view: HardwareView): HardwareRenderer | null {
  const context = openContext(canvas);
  if (!context) return null;
  const gl = context;

  const program = linkProgram(gl, hardwareVertex, hardwareFragment);
  const ground = linkProgram(gl, groundVertex, groundFragment);
  const empty = gl.createVertexArray();
  const showBoard = view !== "drone";
  const showDrone = view !== "board";
  const parts = {
    board: showBoard ? upload(models.board()) : null,
    chips: showBoard ? upload(models.chips()) : null,
    ports: showBoard ? upload(models.ports()) : null,
    drone: showDrone ? upload(models.drone()) : null,
    rotor: showDrone ? upload(models.rotor()) : null,
    blur: showDrone ? upload(models.blur()) : null,
  };

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  if (showBoard) {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, boardPicture());
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const sharper = gl.getExtension("EXT_texture_filter_anisotropic");
    if (sharper) gl.texParameterf(gl.TEXTURE_2D, sharper.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  }

  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    model: at("uModel"), viewProjection: at("uViewProjection"), build: at("uBuild"), drop: at("uDrop"),
    eye: at("uEye"), board: at("uBoard"), reveal: at("uTraceReveal"), signal: at("uSignal"),
    time: at("uTime"), drone: at("uDrone"), spin: at("uSpin"),
  };
  const g = {
    viewProjection: gl.getUniformLocation(ground, "uViewProjection"),
    place: gl.getUniformLocation(ground, "uPlace"),
    size: gl.getUniformLocation(ground, "uSize"),
    weight: gl.getUniformLocation(ground, "uWeight"),
  };

  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
  let viewProjection: Mat4 = new Float32Array(16);
  let disposed = false;
  const works = frameCheck(gl);

  function upload({ values, count }: { values: Float32Array<ArrayBuffer>; count: number }): Part {
    const array = gl.createVertexArray();
    const buffer = gl.createBuffer();
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
    let offset = 0;
    [3, 3, 2, 2].forEach((size, index) => {
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index, size, gl.FLOAT, false, FLOATS * 4, offset * 4);
      offset += size;
    });
    gl.bindVertexArray(null);
    return { array, buffer, count };
  }

  function draw(part: Part | null, model: Mat4, build: number, drop: number) {
    if (!part || build <= 0) return;
    gl.uniformMatrix4fv(u.model, false, model);
    gl.uniform1f(u.build, build);
    gl.uniform1f(u.drop, drop);
    gl.bindVertexArray(part.array);
    gl.drawArrays(gl.TRIANGLES, 0, part.count);
  }

  function shadow(x: number, y: number, z: number, turn: number, size: [number, number], weight: number) {
    if (weight <= 0) return;
    gl.uniform4f(g.place, x, y, z, turn);
    gl.uniform2f(g.size, ...size);
    gl.uniform1f(g.weight, weight);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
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
      const aspect = pixelWidth / pixelHeight;
      const framing = FRAMING[view];
      const lens = 2 * Math.atan(Math.tan((framing.lens * Math.PI) / 360) * Math.max(1, 1.12 / aspect));
      viewProjection = multiplyMat4(
        perspective(lens, aspect, 0.1, 40),
        lookAt(EYE, [0, 0, framing.target], [0, 0, 1]),
      );
    },
    render({ progress, pointerX, pointerY, time, energy }) {
      if (disposed) return false;
      const week = (index: number) => clamp(progress * 4 - index, 0, 1);
      // The bare board is there from the start; week 1 draws its copper.
      const boardIn = showBoard ? 0.45 + 0.55 * week(0) : 0;
      // Week 4: the drone comes together on the board, then lifts off.
      const assembled = view === "drone" ? 1 : clamp(week(3) / 0.55, 0, 1);
      const lift = view === "drone" ? 1 : easeSmooth(clamp((week(3) - 0.5) / 0.5, 0, 1));
      const spin = view === "drone" ? 1 : clamp((week(3) - 0.42) / 0.3, 0, 1);

      const turn = -0.3 + pointerX * 0.12;
      const boardModel = multiplyMat4(
        multiplyMat4(rotationZ(turn), rotationX(-pointerY * 0.05)),
        translation(0, 0, (1 - easeOutCubic(boardIn)) * -0.35 + (view === "board" ? 0 : -0.25)),
      );

      // The drone drifts toward the pointer and banks into the move, as a real one does.
      const bob = Math.sin(time * 1.7) * 0.035 * lift;
      const sway = Math.sin(time * 0.9 + 0.8) * 0.03 * lift;
      const x = (pointerX * 0.34 + sway) * lift;
      const y = pointerY * 0.24 * lift;
      const base = view === "drone" ? 0 : 0.24;
      const height = base + (view === "drone" ? 0 : lift * 0.82) + bob;
      const droneModel = [
        translation(x, y, height),
        rotationZ(-0.3 + turn + pointerX * 0.12),
        rotationX((-pointerY * 0.12 + sway * 0.6) * lift),
        rotationY((0.05 + pointerX * 0.2) * lift),
        scale(view === "drone" ? 1.12 : 0.86),
      ].reduce((a, b) => multiplyMat4(a, b));

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      gl.depthMask(false);
      gl.useProgram(ground);
      gl.bindVertexArray(empty);
      gl.uniformMatrix4fv(g.viewProjection, false, viewProjection);
      if (showBoard) {
        shadow(0.05, 0.05, view === "board" ? -0.42 : -0.66, turn, [BOARD.x, BOARD.y], 0.4 * easeOutCubic(boardIn));
      } else {
        shadow(x * 0.6, y * 0.6, -0.95, 0.2, [0.9, 0.8], 0.24);
      }
      gl.depthMask(true);

      gl.useProgram(program);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniformMatrix4fv(u.viewProjection, false, viewProjection);
      gl.uniform3f(u.eye, ...EYE);
      gl.uniform2f(u.board, BOARD.x, BOARD.y);
      gl.uniform1f(u.reveal, view === "board" ? 1 : clamp(week(0) * 1.15, 0, 1));
      gl.uniform1f(u.signal, week(2) * (0.35 + 0.65 * energy));
      gl.uniform1f(u.time, time);
      gl.uniform4f(u.drone, x, y, lift, showDrone ? assembled : 0);
      gl.uniform1f(u.spin, spin);

      draw(parts.board, boardModel, boardIn, 0);
      draw(parts.chips, boardModel, week(1), 0.7);
      draw(parts.ports, boardModel, week(2), 0.6);
      draw(parts.drone, droneModel, assembled, 0.8);
      if (assembled > 0.55) {
        const rotors = MOTORS.map((motor, index) => {
          const direction = index % 2 ? -1 : 1;
          return multiplyMat4(
            multiplyMat4(droneModel, translation(motor.x, motor.y, ROTOR_HEIGHT)),
            rotationZ(direction * (0.6 + index + time * 23 * spin)),
          );
        });
        const ready = clamp((assembled - 0.55) / 0.45, 0, 1);
        for (const rotor of rotors) draw(parts.rotor, rotor, ready, 0.4);
        gl.depthMask(false);
        for (const rotor of rotors) draw(parts.blur, rotor, ready, 0);
        gl.depthMask(true);
      }
      gl.bindVertexArray(null);
      return works();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      for (const part of Object.values(parts)) {
        if (!part) continue;
        gl.deleteBuffer(part.buffer);
        gl.deleteVertexArray(part.array);
      }
      gl.deleteTexture(texture);
      gl.deleteVertexArray(empty);
      gl.deleteProgram(program);
      gl.deleteProgram(ground);
    },
  };
}

function easeSmooth(value: number) {
  return value * value * (3 - 2 * value);
}

function scale(amount: number): Mat4 {
  return new Float32Array([amount, 0, 0, 0, 0, amount, 0, 0, 0, 0, amount, 0, 0, 0, 0, 1]);
}
