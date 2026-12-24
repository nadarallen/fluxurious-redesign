"use client";

import { Scene3D, type Scene3DProps } from "../Scene3D";
import { screenStills } from "../stills";
import { devicesScene } from "./renderer";

/** Desktop, laptop, tablet and phone in gold, with an interface that gathers out of gold dust. */
export function Devices3D(props: Scene3DProps) {
  return <Scene3D {...props} scene={devicesScene} stills={screenStills} ambient />;
}
