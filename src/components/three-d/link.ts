export type ProgramSource = readonly [vertex: string, fragment: string];

const waiting = new WeakMap<WebGL2RenderingContext, Map<string, WebGLProgram>>();

/** The one way scenes open a context. No graphics chip means no context, and the page shows pictures. */
export function openContext(canvas: HTMLCanvasElement): WebGL2RenderingContext | null {
  return canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: true,
  });
}

function begin(gl: WebGL2RenderingContext, [vertexSource, fragmentSource]: ProgramSource): WebGLProgram {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Unable to allocate a WebGL shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return program;
}

/** Starts compiling in the background. The returned check says when asking for results will not block. */
export function compileAhead(gl: WebGL2RenderingContext, sources: readonly ProgramSource[]): () => boolean {
  const programs = new Map(sources.map((source) => [source.join(), begin(gl, source)]));
  waiting.set(gl, programs);
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  if (!parallel) return () => true;
  return () => [...programs.values()].every((program) => gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR));
}

export function linkProgram(gl: WebGL2RenderingContext, vertexSource: string, fragmentSource: string): WebGLProgram {
  const source: ProgramSource = [vertexSource, fragmentSource];
  const ready = waiting.get(gl);
  const program = ready?.get(source.join()) ?? begin(gl, source);
  ready?.delete(source.join());
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || "WebGL program link failed");
  }
  return program;
}

/**
 * Whether a frame worked. Asking WebGL for errors makes the page wait for the graphics chip,
 * so it is done once, a few frames in.
 */
export function frameCheck(gl: WebGL2RenderingContext): () => boolean {
  let frames = 0;
  return () => {
    frames += 1;
    return frames === 12 ? gl.getError() === gl.NO_ERROR : !gl.isContextLost();
  };
}

/** Remembers a slow result, so scenes that share a model build it once. */
export function once<T>(make: () => T): () => T {
  let value: { made: T } | null = null;
  return () => (value ??= { made: make() }).made;
}
