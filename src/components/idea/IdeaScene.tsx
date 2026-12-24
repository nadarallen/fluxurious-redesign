"use client";

import { useEffect, useRef } from "react";
import { drop, spring, step, wake } from "@/components/effects/motion";
import styles from "./idea.module.css";

const LIVELY_MS = 5000;

/** The bulb's rays, as angles around it. */
const RAYS = [-168, -141, -114, -66, -39, -12];

/**
 * Someone at a laptop having an idea. The eyes and head follow a mouse, and the bulb, messages
 * and hands move for a few seconds after the last scroll or pointer move, then rest.
 */
export function IdeaScene({ className = "", label }: { className?: string; label: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const svg: SVGSVGElement = ref.current;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const x = spring();
    const y = spring();
    let timer = 0;
    let visible = false;

    function follow(dt: number) {
      const movingX = step(x, 9, dt, 0.002);
      const movingY = step(y, 9, dt, 0.002);
      svg.style.setProperty("--look-x", x.value.toFixed(4));
      svg.style.setProperty("--look-y", y.value.toFixed(4));
      return movingX || movingY;
    }

    function enliven() {
      if (!visible || reduced.matches) return;
      svg.dataset.lively = "true";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => delete svg.dataset.lively, LIVELY_MS);
    }

    function onPointer(event: PointerEvent) {
      if (!visible || !mouse.matches || reduced.matches) return;
      const box = svg.getBoundingClientRect();
      const limit = (value: number) => Math.max(-1, Math.min(1, value));
      x.target = limit((event.clientX - (box.left + box.width * 0.6)) / (window.innerWidth * 0.4));
      y.target = limit((event.clientY - (box.top + box.height * 0.36)) / (window.innerHeight * 0.45));
      wake(follow);
      enliven();
    }

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      enliven();
    });
    watcher.observe(svg);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", enliven, { passive: true });
    return () => {
      watcher.disconnect();
      drop(follow);
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", enliven);
    };
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 640 600" fill="none" role="img" aria-label={label} className={`${styles.scene} ${className}`}>
      <defs>
        <linearGradient id="idea-foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b98d35" />
          <stop offset="0.32" stopColor="#e3c676" />
          <stop offset="0.5" stopColor="#f4e6b8" />
          <stop offset="0.7" stopColor="#d9b75f" />
          <stop offset="1" stopColor="#b98d35" />
        </linearGradient>
        <linearGradient id="idea-skin" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#f0d79a" />
          <stop offset="1" stopColor="#d5ab58" />
        </linearGradient>
        <linearGradient id="idea-shirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a3022" />
          <stop offset="1" stopColor="#17130b" />
        </linearGradient>
        <linearGradient id="idea-lid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f281c" />
          <stop offset="0.45" stopColor="#1d180f" />
          <stop offset="1" stopColor="#120f08" />
        </linearGradient>
        <radialGradient id="idea-glow">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#f4dc94" stopOpacity="0.4" />
          <stop offset="1" stopColor="#f4dc94" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="idea-shade">
          <stop offset="0" stopColor="#3c2a08" stopOpacity="0.26" />
          <stop offset="1" stopColor="#3c2a08" stopOpacity="0" />
        </radialGradient>
        <clipPath id="idea-face">
          <path d="M318 206c0-44 30-72 70-72s68 28 68 72v26c0 44-32 80-68 80s-70-36-70-80Z" />
        </clipPath>
      </defs>

      <ellipse cx="332" cy="566" rx="270" ry="26" fill="url(#idea-shade)" />

      {/* idea */}
      <g className={styles.bulb}>
        <circle className={styles.glow} cx="392" cy="62" r="98" fill="url(#idea-glow)" />
        {RAYS.map((angle, index) => {
          const c = Math.cos((angle * Math.PI) / 180);
          const s = Math.sin((angle * Math.PI) / 180);
          return (
            <path
              key={angle}
              className={styles.ray}
              style={{ animationDelay: `${index * 90}ms` }}
              pathLength={1}
              d={`M${(392 + c * 46).toFixed(1)} ${(58 + s * 46).toFixed(1)} L${(392 + c * 68).toFixed(1)} ${(58 + s * 68).toFixed(1)}`}
              stroke="#b98d35"
              strokeWidth="4"
              strokeLinecap="round"
            />
          );
        })}
        <path d="M392 26c-19 0-33 14-33 32 0 12 6 19 12 26 4 5 6 8 6 13h30c0-5 2-8 6-13 6-7 12-14 12-26 0-18-14-32-33-32Z" fill="url(#idea-foil)" stroke="#8f7440" strokeWidth="1.5" />
        <path d="M371 52c2-9 8-14 15-16" stroke="#fffaf0" strokeWidth="4" strokeLinecap="round" />
        <path d="m381 64 5 9 6-9 6 9 5-9M386 73v23M398 73v23" stroke="#7a5710" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M379 102h26M381 109h22" stroke="#17130b" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* body */}
      <path d="M356 290h66v40c0 20-14 32-33 32s-33-12-33-32Z" fill="#c79a45" />
      <path d="M352 322c-44 6-72 26-80 66l-22 152h272l-8-160c-4-34-30-52-78-58-8 24-28 34-44 34s-34-10-40-34Z" fill="url(#idea-shirt)" />
      <path d="M352 322c6 24 24 34 40 34s36-10 44-34" stroke="#c9a047" strokeWidth="4" strokeLinecap="round" />
      <path d="M460 398c-8 44-8 88-2 130" stroke="#c9a047" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />

      {/* head */}
      <g className={styles.head}>
        <path d="M452 214c14-8 26 0 25 16-1 15-13 25-26 20Z" fill="#d5ab58" />
        <path d="M462 224c6 0 7 10-1 15" stroke="#8c671d" strokeWidth="2" strokeLinecap="round" />
        <path d="M318 206c0-44 30-72 70-72s68 28 68 72v26c0 44-32 80-68 80s-70-36-70-80Z" fill="url(#idea-skin)" />
        <g clipPath="url(#idea-face)">
          <path d="M456 176c-16 40-14 92-56 138h64Z" fill="#b98d35" fillOpacity="0.3" />
        </g>
        <path
          d="M312 204c-14-22-8-46 10-54-4-24 20-42 42-34 12-20 44-20 54-2 24-8 46 10 42 34 20 8 22 38 6 58-8-6-14-16-16-28-18 4-32-4-38-16-14 14-34 18-50 10-12 14-32 16-50 32Z"
          fill="#17130b"
        />
        <path d="M334 146c8-10 18-14 28-14M396 124c10-2 18 2 22 8" stroke="#8f7440" strokeWidth="2.5" strokeLinecap="round" />
        <g className={styles.face}>
          <path d="M334 194c6-5 14-6 21-3M392 190c7-4 16-3 22 2" stroke="#17130b" strokeWidth="4.5" strokeLinecap="round" />
          <g className={styles.eyes}>
            <circle cx="346" cy="213" r="5.6" fill="#17130b" />
            <circle cx="403" cy="212" r="5.6" fill="#17130b" />
          </g>
          <g stroke="#17130b" strokeOpacity="0.85" strokeWidth="2.6">
            <circle cx="346" cy="213" r="19" fill="#fffaf0" fillOpacity="0.22" />
            <circle cx="403" cy="212" r="19" fill="#fffaf0" fillOpacity="0.22" />
            <path d="M365 211c6-4 12-4 19 0M422 209l30 7" strokeLinecap="round" />
          </g>
          <path d="M372 222c-3 12-9 20-7 25 2 4 7 4 11 3" stroke="#8c671d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M352 270c12 13 32 13 44-2" stroke="#7a3f12" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>

      {/* desk */}
      <path d="M62 536h540c10 0 14 10 6 16-40 26-140 38-276 38S96 578 56 552c-8-6-4-16 6-16Z" fill="url(#idea-foil)" />
      <path d="M58 538h548" stroke="#fffaf0" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />

      {/* laptop, seen from behind */}
      <path d="M236 526h186c6 0 8 10 0 10H238Z" fill="#8f7440" />
      <path d="M92 382c-2-9 3-15 12-15l130-5c8 0 13 4 15 11l46 149c2 8-1 13-9 13l-140 1c-8 0-13-4-15-11Z" fill="url(#idea-lid)" stroke="#c9a047" strokeWidth="3" />
      <path d="M108 380l122-5" stroke="#fffaf0" strokeOpacity="0.16" strokeWidth="3" strokeLinecap="round" />
      <path d="m192 428 20 10 4 24-18 12-20-10-4-24Z" stroke="#d9b75f" strokeWidth="3" strokeLinejoin="round" />
      <path d="m174 440 20 10 18-12M194 450l4 24" stroke="#d9b75f" strokeWidth="3" strokeLinejoin="round" />

      {/* arms */}
      <g className={styles.handBack}>
        <path d="M296 424c-2 36 4 62 22 84" stroke="url(#idea-skin)" strokeWidth="32" strokeLinecap="round" />
      </g>
      <path d="M302 366c-14 20-18 42-16 68" stroke="#2a2217" strokeWidth="50" strokeLinecap="round" />
      <path d="M262 444c16 6 34 5 50-3" stroke="#c9a047" strokeWidth="4" strokeLinecap="round" />
      <g className={styles.handFront}>
        <path d="M494 440c10 34 6 60-24 66-34 6-74 8-112 8" stroke="url(#idea-skin)" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M352 506c-10-2-18 2-24 10M356 516c-10 0-18 4-22 10" stroke="#d5ab58" strokeWidth="9" strokeLinecap="round" />
        <path d="M430 498h16v30h-16z" fill="#17130b" />
        <rect x="427" y="501" width="22" height="24" rx="5" fill="url(#idea-foil)" stroke="#7a5710" />
      </g>
      <path d="M480 370c14 20 20 42 20 68" stroke="#2a2217" strokeWidth="54" strokeLinecap="round" />
      <path d="M472 452c18 7 38 6 54-3" stroke="#c9a047" strokeWidth="4" strokeLinecap="round" />

      {/* cup */}
      <path d="M548 494h38l-4 36c-1 4-4 6-8 6h-14c-4 0-7-2-8-6Z" fill="#ffffff" stroke="#c9a047" strokeWidth="2.5" />
      <path d="M585 502c14-2 16 18-2 19" stroke="#c9a047" strokeWidth="2.5" />
      <path className={styles.steam} d="M560 484c-5-7 5-11 0-19M574 484c-5-7 5-11 0-19" stroke="#c9a047" strokeWidth="2.5" strokeLinecap="round" />

      {/* messages */}
      <g className={styles.brief}>
        <path d="M66 150h186c9 0 15 6 15 15v66c0 9-6 15-15 15h-14l-14 30-24-30H66c-9 0-15-6-15-15v-66c0-9 6-15 15-15Z" fill="#ffffff" stroke="#c9a047" strokeWidth="2.5" strokeLinejoin="round" />
        {[
          ["M76 178h150", "#b98d35"],
          ["M76 199h130", "#d9b75f"],
          ["M76 220h88", "#d9b75f"],
        ].map(([d, color], index) => (
          <path key={d} className={styles.line} style={{ animationDelay: `${index * 320}ms` }} pathLength={1} d={d} stroke={color} strokeWidth="7" strokeLinecap="round" />
        ))}
      </g>
      <g className={styles.mail}>
        <path d="M520 172h84c9 0 15 6 15 15v60c0 9-6 15-15 15h-52l-24 26-2-26h-6c-9 0-15-6-15-15v-60c0-9 6-15 15-15Z" fill="#17130b" stroke="#c9a047" strokeWidth="2.5" strokeLinejoin="round" />
        <g transform="rotate(-9 562 217)">
          <rect x="532" y="196" width="60" height="42" rx="5" fill="url(#idea-foil)" />
          <path d="m534 200 28 22 28-22" stroke="#7a5710" strokeWidth="3" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}
