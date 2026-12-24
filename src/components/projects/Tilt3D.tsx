"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./projects.module.css";

/**
 * Leans its child toward a fine pointer with a damped spring. Touch, keyboard focus
 * and reduced motion never move it, and the loop stops once the spring settles.
 */
export function Tilt3D({
  children,
  max = 3,
  className = "",
}: {
  children: ReactNode;
  max?: number;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    if (!root || !body) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    // x lean, y lean, lift
    const target = [0, 0, 0];
    const value = [0, 0, 0];
    const speed = [0, 0, 0];
    let frame = 0;
    let last = 0;

    function paint() {
      const [rx, ry, lift] = value;
      body!.style.transform = `rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;
      body!.style.setProperty("--lift", lift.toFixed(4));
    }

    function rest() {
      body!.style.transform = "";
      body!.style.removeProperty("--lift");
    }

    function tick(time: number) {
      const step = Math.min((time - last) / 1000 || 0.016, 0.032);
      last = time;
      let moving = false;
      for (let i = 0; i < 3; i += 1) {
        speed[i] += ((target[i] - value[i]) * 170 - speed[i] * 24) * step;
        value[i] += speed[i] * step;
        if (Math.abs(target[i] - value[i]) > 0.002 || Math.abs(speed[i]) > 0.02) moving = true;
        else {
          value[i] = target[i];
          speed[i] = 0;
        }
      }
      if (moving) {
        paint();
        frame = requestAnimationFrame(tick);
        return;
      }
      frame = 0;
      if (target[2] === 0) rest();
      else paint();
    }

    function run() {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function move(event: PointerEvent) {
      if (event.pointerType === "touch" || !fine.matches || reduced.matches) return;
      const box = root!.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      target[0] = (0.5 - y) * 2 * max;
      target[1] = (x - 0.5) * 2 * max;
      target[2] = 1;
      body!.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      body!.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      run();
    }

    function leave() {
      if (target[2] === 0) return;
      target.fill(0);
      run();
    }

    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("pointercancel", leave);
      rest();
    };
  }, [max]);

  return (
    <div ref={rootRef} className={`${styles.tilt} ${className}`}>
      <div ref={bodyRef} className={styles.tiltBody}>
        {children}
        <span aria-hidden="true" className={styles.glare} />
      </div>
    </div>
  );
}
