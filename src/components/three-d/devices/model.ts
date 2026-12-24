import { Material, Mesh } from "../hardware/mesh";

const { Gold, Ceramic, Glass, Light, Brushed } = Material;

export const deviceNames = ["monitor", "laptop", "tablet", "phone"] as const;
export type DeviceName = (typeof deviceNames)[number];

/** Half width and half height of each lit screen. The interface is laid out inside it. */
export const SCREENS: Record<DeviceName, [number, number]> = {
  monitor: [1.28, 0.73],
  laptop: [0.79, 0.5],
  tablet: [0.43, 0.6],
  phone: [0.205, 0.44],
};

/** A gold body with a black glass face. Origin at the centre of the screen, facing -y. */
function slab(name: DeviceName, rim: number, corner: number, depth: number) {
  const [w, h] = SCREENS[name];
  return new Mesh()
    .panel([0, 0, 0], [w + rim, h + rim], corner + rim, depth, { material: Gold })
    .panel([0, -depth, 0], [w + rim * 0.35, h + rim * 0.35], corner, 0.004, { material: Glass });
}

export function monitorMesh() {
  const mesh = slab("monitor", 0.035, 0.05, 0.035);
  const [, h] = SCREENS.monitor;
  mesh.box([0, 0.09, -h - 0.2], [0.17, 0.02, 0.34], 0.012, { material: Brushed });
  mesh.box([0, 0.02, -h - 0.545], [0.46, 0.26, 0.014], 0.012, { material: Brushed });
  return mesh;
}

export function lidMesh() {
  const mesh = slab("laptop", 0.03, 0.045, 0.017);
  mesh.cylinder([0, -0.023, SCREENS.laptop[1] + 0.012], 0.006, 0.004, { material: Light }, 12);
  return mesh;
}

export const LAPTOP_DEPTH = 0.54;

/** Drawn upright like the others, then laid flat by its matrix. */
export function keyboardMesh() {
  const w = SCREENS.laptop[0] + 0.03;
  const mesh = new Mesh().panel([0, 0, 0], [w, LAPTOP_DEPTH], 0.07, 0.024, { material: Gold });
  mesh.panel([0, -0.023, 0.16], [w - 0.1, 0.27], 0.02, 0.003, { material: Ceramic });
  for (let row = 0; row < 5; row += 1) {
    const z = 0.375 - row * 0.107;
    if (row === 4) {
      for (const x of [-0.6, -0.49, -0.38, 0.38, 0.49, 0.6]) mesh.box([x, -0.03, z], [0.046, 0.006, 0.043], 0.005, { material: Ceramic });
      mesh.box([0, -0.03, z], [0.31, 0.006, 0.043], 0.005, { material: Gold });
      continue;
    }
    for (let column = 0; column < 13; column += 1) {
      const accent = (row === 0 && column === 0) || (row === 2 && column === 12);
      mesh.box([-0.642 + column * 0.107, -0.03, z], [0.046, 0.006, 0.043], 0.005, { material: accent ? Gold : Ceramic });
    }
  }
  mesh.panel([0, -0.024, -0.32], [0.25, 0.155], 0.02, 0.004, { material: Brushed });
  return mesh;
}

export function tabletMesh() {
  const mesh = slab("tablet", 0.035, 0.05, 0.02);
  mesh.box([SCREENS.tablet[0] + 0.036, 0, 0.42], [0.005, 0.008, 0.07], 0.004, { material: Brushed });
  return mesh;
}

export function phoneMesh() {
  const [w, h] = SCREENS.phone;
  const mesh = slab("phone", 0.018, 0.06, 0.022);
  for (const [side, z, half] of [[1, 0.14, 0.06], [-1, 0.2, 0.035], [-1, 0.1, 0.035]]) {
    mesh.box([side * (w + 0.019), 0, z], [0.005, 0.008, half], 0.004, { material: Brushed });
  }
  mesh.panel([0, -0.0265, h - 0.045], [0.05, 0.014], 0.0135, 0.002, { material: Ceramic });
  return mesh;
}
