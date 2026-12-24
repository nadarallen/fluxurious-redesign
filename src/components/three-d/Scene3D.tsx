"use client";

import { useRef, useState, type RefObject } from "react";
import { Stills } from "./Stills";
import { useScene3D, type SceneRenderer } from "./useScene3D";

export type Scene3DProps = {
  /** 0 to 1. Leave it out to show the finished object. */
  progressRef?: RefObject<number>;
  className?: string;
  label: string;
};

/**
 * A picture drawn by WebGL. The last of `stills` stands in until the first good frame. If WebGL
 * never runs, the stills follow the scroll instead, so the story still works.
 */
export function Scene3D({
  create,
  ambient,
  stills,
  fit = "object-contain",
  eager = false,
  progressRef,
  className = "",
  label,
}: Scene3DProps & {
  create: (canvas: HTMLCanvasElement) => SceneRenderer | null;
  ambient?: boolean;
  stills: string[];
  fit?: "object-contain" | "object-cover";
  eager?: boolean;
}) {
  const wrapper = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState<"waiting" | "live" | "unavailable">("waiting");
  useScene3D({ wrapper, canvas }, create, { progressRef, ambient, onChange: setDrawing });

  return (
    <div ref={wrapper} role="img" aria-label={label} className={className}>
      {drawing === "unavailable" && progressRef && stills.length > 1 ? (
        <Stills frames={stills} progressRef={progressRef} fit={fit} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- already sized and compressed
        <img
          src={stills[stills.length - 1]}
          alt=""
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className={`absolute inset-0 h-full w-full ${fit} ${drawing === "live" ? "invisible" : ""} ${
            progressRef && drawing === "waiting" ? "motion-safe:opacity-0 noscript:opacity-100!" : ""
          }`}
        />
      )}
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={`absolute inset-0 block h-full w-full transition-opacity duration-300 motion-reduce:transition-none ${
          drawing === "live" ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
