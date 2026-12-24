// One animation loop and the springs shared by every effect.

/** Return true to keep running. A task that returns false is dropped until woken. */
export type FrameTask = (dt: number) => boolean;

const tasks = new Set<FrameTask>();
let frame = 0;
let last = 0;

function effectsFrame(now: number) {
  // A long gap (a hidden tab, a slow frame) must not throw the springs across the screen.
  const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
  last = now;
  for (const task of tasks) {
    if (!task(dt)) tasks.delete(task);
  }
  frame = tasks.size > 0 ? requestAnimationFrame(effectsFrame) : 0;
  if (!frame) last = 0;
}

export function wake(task: FrameTask) {
  tasks.add(task);
  if (!frame) frame = requestAnimationFrame(effectsFrame);
}

export function drop(task: FrameTask) {
  tasks.delete(task);
  if (tasks.size === 0 && frame) {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  }
}

export interface Spring {
  value: number;
  velocity: number;
  target: number;
}

export function spring(value = 0): Spring {
  return { value, velocity: 0, target: value };
}

export function snap(state: Spring, value: number) {
  state.value = value;
  state.target = value;
  state.velocity = 0;
}

/** Critically damped, solved exactly, so it behaves the same at any frame rate. */
export function step(state: Spring, omega: number, dt: number, rest = 0.05): boolean {
  const offset = state.value - state.target;
  const drift = state.velocity + omega * offset;
  const decay = Math.exp(-omega * dt);
  state.value = state.target + (offset + drift * dt) * decay;
  state.velocity = (state.velocity - omega * drift * dt) * decay;
  if (Math.abs(state.value - state.target) < rest && Math.abs(state.velocity) < rest * 10) {
    snap(state, state.target);
    return false;
  }
  return true;
}
