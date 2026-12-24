"use client";

import { Scene3D, type Scene3DProps } from "../Scene3D";
import { boardStill, deviceStills, droneStill } from "../stills";
import { createHardwareRenderer, type HardwareView } from "./renderer";

const views = {
  both: { create: (canvas: HTMLCanvasElement) => createHardwareRenderer(canvas, "both"), stills: deviceStills },
  board: { create: (canvas: HTMLCanvasElement) => createHardwareRenderer(canvas, "board"), stills: [boardStill] },
  drone: { create: (canvas: HTMLCanvasElement) => createHardwareRenderer(canvas, "drone"), stills: [droneStill] },
};

/**
 * Gold-plated hardware: a single-board computer, a drone, or the drone over the board.
 * With progressRef, "both" builds itself: board, chips, ports and signals, then takeoff.
 */
export function Hardware3D({ view = "both", ...props }: Scene3DProps & { view?: HardwareView; eager?: boolean }) {
  return <Scene3D {...props} {...views[view]} ambient />;
}
