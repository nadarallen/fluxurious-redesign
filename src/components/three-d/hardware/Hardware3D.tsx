"use client";

import { Scene3D, type Scene3DProps } from "../Scene3D";
import { boardStill, deviceStills, droneStill } from "../stills";
import { hardwareScene, type HardwareView } from "./renderer";

const views = {
  both: { scene: hardwareScene("both"), stills: deviceStills },
  board: { scene: hardwareScene("board"), stills: [boardStill] },
  drone: { scene: hardwareScene("drone"), stills: [droneStill] },
};

/**
 * Gold-plated hardware: a single-board computer, a drone, or the drone over the board.
 * With progressRef, "both" builds itself: board, chips, ports and signals, then takeoff.
 */
export function Hardware3D({ view = "both", ...props }: Scene3DProps & { view?: HardwareView; eager?: boolean }) {
  return <Scene3D {...props} {...views[view]} ambient />;
}
