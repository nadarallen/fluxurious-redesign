import { createPlateGeometry } from "./geometry";
import {
  clamp,
  easeOutCubic,
  lookAt,
  multiplyMat4,
  perspective,
  rotationX,
  rotationY,
  rotationZ,
  translation,
  type Mat4,
  type Vec3,
} from "./math";
import { fragmentShader, vertexShader } from "./shaders";

const EYE: Vec3 = [3.35, -4.8, 3.65];
const TARGET: Vec3 = [0, 0, -0.04];
const PLATE_GAP = 0.3;
const GROUND = -0.6;

type Uniforms = {
  model: WebGLUniformLocation;
  viewProjection: WebGLUniformLocation;
  cameraPosition: WebGLUniformLocation;
  plate: WebGLUniformLocation;
  gold: WebGLUniformLocation;
  sweep: WebGLUniformLocation;
  sweepPosition: WebGLUniformLocation;
  opacity: WebGLUniformLocation;
  covered: WebGLUniformLocation;
};

export type RenderState = {
  progress: number;
  reducedMotion: boolean;
  leanX: number;
  leanY: number;
  spin: number;
};

export type PlateRenderer = {
  resize(width: number, height: number, pixelRatio: number): void;
  render(state: RenderState): boolean;
  dispose(): void;
};

export function createPlateRenderer(canvas: HTMLCanvasElement): PlateRenderer | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  let program: WebGLProgram | null = null;
  let vertexArray: WebGLVertexArrayObject | null = null;
  let vertexBuffer: WebGLBuffer | null = null;

  try {
    program = linkProgram(gl);
    vertexArray = gl.createVertexArray();
    vertexBuffer = gl.createBuffer();
    if (!vertexArray || !vertexBuffer) throw new Error("Unable to allocate WebGL plate geometry");

    const geometry = createPlateGeometry();
    gl.bindVertexArray(vertexArray);
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, geometry.vertices, gl.STATIC_DRAW);
    const stride = 9 * Float32Array.BYTES_PER_ELEMENT;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 3 * Float32Array.BYTES_PER_ELEMENT);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, stride, 6 * Float32Array.BYTES_PER_ELEMENT);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 1, gl.FLOAT, false, stride, 8 * Float32Array.BYTES_PER_ELEMENT);
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);

    const uniforms = getUniforms(gl, program);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.frontFace(gl.CCW);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    let viewProjection = new Float32Array(16);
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
        // Below a 1.15 aspect the width is the tight side, so widen the lens to keep the stack whole.
        const aspect = pixelWidth / pixelHeight;
        const lens = 2 * Math.atan(Math.tan((22 * Math.PI) / 360) * Math.max(1, 1.15 / aspect));
        const projection = perspective(lens, aspect, 0.1, 40);
        const view = lookAt(EYE, TARGET, [0, 0, 1]);
        viewProjection = multiplyMat4(projection, view);
      },
      render(state) {
        if (disposed || canvas.width === 0 || canvas.height === 0) return false;
        const progress = state.reducedMotion ? 1 : clamp(state.progress, 0, 1);
        const sweep = state.reducedMotion ? 0 : easeOutCubic(clamp((progress - 0.9) / 0.1, 0, 1));
        const stackTurn = state.reducedMotion ? 0 : sweep * (20 * Math.PI / 180);
        const stackModel = multiplyMat4(
          multiplyMat4(rotationZ(stackTurn + state.spin), rotationY(state.leanY)),
          rotationX(state.leanX),
        );

        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.useProgram(program);
        gl.bindVertexArray(vertexArray);
        gl.uniformMatrix4fv(uniforms.viewProjection, false, viewProjection);
        gl.uniform3f(uniforms.cameraPosition, EYE[0], EYE[1], EYE[2]);
        // Brightest halfway across, gone at both ends.
        gl.uniform1f(uniforms.sweep, Math.sin(sweep * Math.PI));
        gl.uniform1f(uniforms.sweepPosition, -1.25 + sweep * 2.5);

        const first = state.reducedMotion ? 1 : easeOutCubic(clamp(progress * 4, 0, 1));
        const ground = multiplyMat4(rotationZ(stackTurn + state.spin), translation(0, 0, GROUND));
        gl.depthMask(false);
        gl.uniformMatrix4fv(uniforms.model, false, scaleXY(ground, 2.1));
        gl.uniform1i(uniforms.plate, -1);
        gl.uniform1f(uniforms.opacity, first);
        gl.uniform1f(uniforms.gold, 0);
        gl.uniform1f(uniforms.covered, 0);
        gl.drawArrays(gl.TRIANGLES, 0, geometry.vertexCount);
        gl.depthMask(true);

        for (let plate = 0; plate < 4; plate += 1) {
          const arrival = state.reducedMotion ? 1 : clamp(progress * 4 - plate, 0, 1);
          if (arrival <= 0) continue;

          const settled = easeOutCubic(arrival);
          const drop = (1 - settled) * 0.95;
          const dropRotation = (1 - settled) * 0.105;
          let model: Mat4 = multiplyMat4(
            stackModel,
            translation(0, 0, (plate - 1.5) * PLATE_GAP + drop),
          );
          model = multiplyMat4(model, rotationY(dropRotation));
          model = multiplyMat4(model, rotationX(-dropRotation * 0.64));
          model = multiplyMat4(model, rotationZ((plate % 2 === 0 ? 1 : -1) * dropRotation * 0.5));

          gl.uniformMatrix4fv(uniforms.model, false, model);
          gl.uniform1i(uniforms.plate, plate);
          gl.uniform1f(uniforms.gold, clamp((arrival - 0.35) / 0.65, 0, 1));
          gl.uniform1f(uniforms.opacity, clamp(arrival / 0.3, 0, 1));
          const above = state.reducedMotion ? 1 : clamp(progress * 4 - plate - 1, 0, 1);
          gl.uniform1f(uniforms.covered, plate === 3 ? 0 : easeOutCubic(above));
          gl.drawArrays(gl.TRIANGLES, 0, geometry.vertexCount);
        }

        gl.bindVertexArray(null);
        return gl.getError() === gl.NO_ERROR;
      },
      dispose() {
        if (disposed) return;
        disposed = true;
        gl.deleteBuffer(vertexBuffer);
        gl.deleteVertexArray(vertexArray);
        gl.deleteProgram(program);
      },
    };
  } catch (error) {
    if (vertexBuffer) gl.deleteBuffer(vertexBuffer);
    if (vertexArray) gl.deleteVertexArray(vertexArray);
    if (program) gl.deleteProgram(program);
    throw error;
  }
}

/** Scales a model's own x and y axes, leaving its position alone. */
function scaleXY(matrix: Mat4, amount: number): Mat4 {
  const result = new Float32Array(matrix);
  for (let index = 0; index < 8; index += 1) result[index] *= amount;
  return result;
}

function getUniforms(gl: WebGL2RenderingContext, program: WebGLProgram): Uniforms {
  return {
    model: requiredUniform(gl, program, "uModel"),
    viewProjection: requiredUniform(gl, program, "uViewProjection"),
    cameraPosition: requiredUniform(gl, program, "uCameraPosition"),
    plate: requiredUniform(gl, program, "uPlate"),
    gold: requiredUniform(gl, program, "uGold"),
    sweep: requiredUniform(gl, program, "uSweep"),
    sweepPosition: requiredUniform(gl, program, "uSweepPosition"),
    opacity: requiredUniform(gl, program, "uOpacity"),
    covered: requiredUniform(gl, program, "uCovered"),
  };
}

function requiredUniform(
  gl: WebGL2RenderingContext,
  program: WebGLProgram,
  name: string,
): WebGLUniformLocation {
  const location = gl.getUniformLocation(program, name);
  if (!location) throw new Error(`Missing WebGL uniform: ${name}`);
  return location;
}

function linkProgram(gl: WebGL2RenderingContext): WebGLProgram {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexShader);
  let fragment: WebGLShader;
  try {
    fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
  } catch (error) {
    gl.deleteShader(vertex);
    throw error;
  }
  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    throw new Error("Unable to allocate WebGL shader program");
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program) || "WebGL shader link failed";
    gl.deleteProgram(program);
    throw new Error(message);
  }
  return program;
}

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Unable to allocate WebGL shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "WebGL shader compilation failed";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}
