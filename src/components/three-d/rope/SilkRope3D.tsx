"use client";

import { Scene3D, type Scene3DProps } from "../Scene3D";
import { ropeStills } from "../stills";
import { createRopeRenderer } from "./renderer";

/** The silk rope. Purely visual: the story's words live in the page. */
export function SilkRope3D(props: Scene3DProps) {
  return <Scene3D {...props} create={createRopeRenderer} stills={ropeStills} fit="object-cover" ambient />;
}
