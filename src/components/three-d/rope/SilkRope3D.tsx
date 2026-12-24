"use client";

import { Scene3D, type Scene3DProps } from "../Scene3D";
import { ropeStills } from "../stills";
import { ropeScene } from "./renderer";

/** The silk rope. Purely visual: the story's words live in the page. */
export function SilkRope3D(props: Scene3DProps) {
  return <Scene3D {...props} scene={ropeScene} stills={ropeStills} fit="object-cover" ambient />;
}
