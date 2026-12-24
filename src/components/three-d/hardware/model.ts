import { Material, Mesh } from "./mesh";

const { Gold, Ceramic, Board, Glass, Blur, Light, Brushed } = Material;

/** Half sizes of the board. Same proportions as a credit-card sized computer. */
export const BOARD = { x: 1.36, y: 0.9, z: 0.032 };
const TOP = BOARD.z;

/** Repeatable scatter, so the board is the same on every visit. */
function scatter(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

export function boardMesh() {
  return new Mesh().box([0, 0, 0], [BOARD.x, BOARD.y, BOARD.z], 0.022, { material: Board });
}

export function chipsMesh() {
  const mesh = new Mesh();
  // Main processor: dark package under a gold heat spreader.
  mesh.box([-0.28, 0.06, TOP + 0.022], [0.29, 0.29, 0.022], 0.01, { material: Ceramic, order: 0 });
  mesh.box([-0.28, 0.06, TOP + 0.062], [0.225, 0.225, 0.02], 0.014, { material: Gold, order: 0.12 });
  // Memory, power and network controllers.
  mesh.box([0.36, 0.06, TOP + 0.032], [0.17, 0.23, 0.032], 0.012, { material: Ceramic, order: 0.25 });
  mesh.box([-0.98, 0.12, TOP + 0.024], [0.13, 0.13, 0.024], 0.01, { material: Ceramic, order: 0.35 });
  mesh.box([0.36, -0.47, TOP + 0.024], [0.15, 0.12, 0.024], 0.01, { material: Ceramic, order: 0.45 });
  mesh.box([-0.98, 0.12, TOP + 0.05], [0.07, 0.07, 0.006], 0.004, { material: Gold, order: 0.4 });

  const random = scatter(11);
  const free = (x: number, y: number) =>
    !(Math.abs(x + 0.28) < 0.38 && Math.abs(y - 0.06) < 0.38) &&
    !(Math.abs(x - 0.36) < 0.25 && Math.abs(y - 0.06) < 0.31) &&
    !(Math.abs(x - 0.36) < 0.23 && Math.abs(y + 0.47) < 0.2) &&
    !(Math.abs(x + 0.98) < 0.21 && Math.abs(y - 0.12) < 0.21);
  let placed = 0;
  while (placed < 34) {
    const x = Math.round((-1.2 + random() * 1.95) * 18) / 18;
    const y = Math.round((-0.6 + random() * 1.12) * 18) / 18;
    if (!free(x, y)) continue;
    const across = random() > 0.5;
    const order = 0.45 + 0.5 * random();
    const half: [number, number, number] = across ? [0.034, 0.017, 0.014] : [0.017, 0.034, 0.014];
    mesh.box([x, y, TOP + 0.014], half, 0.004, { material: placed % 3 === 0 ? Ceramic : Gold, order });
    placed += 1;
  }
  for (const [x, y] of [[-1.16, -0.42], [-1.0, -0.42], [-0.62, -0.5], [0.72, 0.42]]) {
    mesh.cylinder([x, y, TOP], 0.06, 0.13, { material: Ceramic, order: 0.7 }, 24);
    mesh.cylinder([x, y, TOP + 0.128], 0.046, 0.008, { material: Gold, order: 0.72 }, 24);
  }
  return mesh;
}

export function portsMesh() {
  const mesh = new Mesh();
  // Forty-pin header along the back edge.
  mesh.box([-0.32, 0.76, TOP + 0.045], [0.86, 0.068, 0.045], 0.008, { material: Ceramic, order: 0 });
  for (let column = 0; column < 20; column += 1) {
    for (const row of [-0.031, 0.031]) {
      mesh.box([-1.136 + column * 0.086, 0.76 + row, TOP + 0.13], [0.012, 0.012, 0.075], 0.005, {
        material: Gold,
        order: 0.1 + column * 0.02,
      });
    }
  }
  // Two double USB ports and the network port, open towards +x.
  for (const [y, half, order] of [[0.5, 0.2, 0.35], [0.03, 0.2, 0.45]] as const) {
    mesh.box([1.12, y, TOP + 0.21], [0.29, half, 0.21], 0.018, { material: Brushed, order });
    for (const z of [0.115, 0.305]) {
      mesh.box([1.405, y, TOP + z], [0.008, half - 0.035, 0.068], 0.004, { material: Ceramic, order });
      mesh.box([1.41, y, TOP + z + 0.018], [0.008, half - 0.06, 0.02], 0.004, { material: Gold, order });
    }
  }
  mesh.box([1.1, -0.5, TOP + 0.18], [0.31, 0.21, 0.18], 0.018, { material: Brushed, order: 0.55 });
  mesh.box([1.405, -0.5, TOP + 0.17], [0.008, 0.15, 0.115], 0.004, { material: Ceramic, order: 0.55 });
  mesh.box([1.41, -0.62, TOP + 0.31], [0.006, 0.022, 0.012], 0.003, { material: Light, order: 0.6 });
  mesh.box([1.41, -0.38, TOP + 0.31], [0.006, 0.022, 0.012], 0.003, { material: Light, order: 0.6 });
  // Power and two display ports along the front edge.
  for (const [x, half, order] of [[-1.02, 0.1, 0.65], [-0.58, 0.085, 0.72], [-0.26, 0.085, 0.78]] as const) {
    mesh.box([x, -0.84, TOP + 0.045], [half, 0.1, 0.045], 0.02, { material: Brushed, order });
    mesh.box([x, -0.938, TOP + 0.045], [half - 0.026, 0.006, 0.022], 0.005, { material: Ceramic, order });
  }
  // Camera ribbon sockets.
  mesh.box([0.02, -0.62, TOP + 0.04], [0.03, 0.2, 0.04], 0.008, { material: Ceramic, order: 0.85 });
  mesh.box([0.1, -0.62, TOP + 0.03], [0.012, 0.2, 0.03], 0.005, { material: Gold, order: 0.9 });
  mesh.box([-1.27, 0.42, TOP + 0.01], [0.022, 0.014, 0.01], 0.004, { material: Light, order: 1 });
  return mesh;
}

const ARM = 0.92;
/** Where the four motors sit, seen from above. */
export const MOTORS = [45, 135, 225, 315].map((degrees) => {
  const angle = (degrees * Math.PI) / 180;
  return { x: Math.cos(angle) * ARM, y: Math.sin(angle) * ARM, angle };
});
export const ROTOR_HEIGHT = 0.2;
export const ROTOR = 0.43;

export function droneMesh() {
  const mesh = new Mesh();
  // Body: gold shell, dark glass canopy, a seam between them.
  mesh.box([0, 0, 0], [0.36, 0.23, 0.075], 0.07, { material: Gold, order: 0 });
  mesh.box([0, 0, 0.056], [0.33, 0.2, 0.04], 0.036, { material: Ceramic, order: 0.05 });
  mesh.ellipsoid([0.03, 0, 0.088], [0.265, 0.158, 0.095], { material: Glass, order: 0.1 });
  mesh.box([-0.25, 0, 0.1], [0.05, 0.07, 0.008], 0.005, { material: Gold, order: 0.12 });
  // Battery and side vents.
  for (const side of [1, -1]) {
    for (let slot = 0; slot < 4; slot += 1) {
      mesh.box([-0.18 + slot * 0.05, side * 0.232, 0], [0.012, 0.004, 0.026], 0.003, { material: Ceramic, order: 0.1 });
    }
  }
  MOTORS.forEach(({ angle }, index) => {
    const order = 0.3 + index * 0.1;
    // Arms are modelled along +x and turned into place.
    mesh.box([0.56, 0, 0.012], [0.33, 0.042, 0.026], 0.02, { material: Gold, order, turn: angle });
    mesh.box([0.56, 0, 0.04], [0.26, 0.014, 0.006], 0.004, { material: Ceramic, order, turn: angle });
    mesh.lathe([ARM, 0, -0.05], [[0, 0], [0.07, 0], [0.09, 0.03], [0.09, 0.1], [0.07, 0.115]], 32, { material: Gold, order, turn: angle });
    mesh.cylinder([ARM, 0, 0.065], 0.074, 0.075, { material: Ceramic, order: order + 0.06, turn: angle }, 32);
    mesh.cylinder([ARM, 0, 0.14], 0.03, 0.075, { material: Gold, order: order + 0.08, turn: angle }, 20);
    mesh.torus([ARM, 0, 0.115], ROTOR + 0.045, 0.014, { material: Gold, order: order + 0.12, turn: angle }, 72);
    // Three slim struts hold the guard ring.
    for (const strut of [0, 2.094, 4.189]) {
      mesh.box(
        [ARM + Math.cos(strut) * 0.275, Math.sin(strut) * 0.275, 0.108],
        [0.2, 0.009, 0.007],
        0.005,
        { material: Ceramic, order: order + 0.1, angle: strut, turn: angle },
      );
    }
    mesh.lathe([ARM, 0, -0.2], [[0, 0], [0.018, 0.004], [0.014, 0.15]], 14, { material: Ceramic, order, turn: angle });
    mesh.box([ARM + 0.086, 0, -0.004], [0.008, 0.02, 0.008], 0.004, { material: Light, order, turn: angle });
  });
  // Camera on its gimbal, looking forward and down.
  mesh.torus([0.27, 0, -0.1], 0.062, 0.011, { material: Gold, order: 0.8 }, 32);
  mesh.ellipsoid([0.27, 0, -0.115], [0.056, 0.056, 0.056], { material: Ceramic, order: 0.82 });
  mesh.ellipsoid([0.31, 0, -0.128], [0.026, 0.03, 0.03], { material: Glass, order: 0.84 });
  return mesh;
}

export function rotorMesh() {
  const mesh = new Mesh();
  mesh.blade(ROTOR, false, { material: Gold });
  mesh.blade(ROTOR, true, { material: Gold });
  mesh.lathe([0, 0, -0.018], [[0.044, 0], [0.044, 0.03], [0.02, 0.05], [0, 0.052]], 20, { material: Gold });
  return mesh;
}

export function blurMesh() {
  return new Mesh().lathe([0, 0, 0], [[ROTOR + 0.01, 0], [0, 0.001]], 48, { material: Blur });
}
