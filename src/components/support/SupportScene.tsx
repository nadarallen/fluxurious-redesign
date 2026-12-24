"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./support.module.css";

const GREETING = [..."Let’s talk"];

/**
 * Someone from the studio answering inside a phone: they wave, a greeting types itself, the call
 * rings, a letter arrives and the call gets booked. It loops like a short video while it is on
 * screen, so it carries its own pause button. Reduced motion and no JavaScript show the last frame.
 */
export function SupportScene({ className = "", label }: { className?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${styles.frame} ${className}`} data-playing={(visible && !paused) || undefined}>
      <svg viewBox="0 0 640 600" fill="none" role="img" aria-label={label} className={styles.scene}>
        <defs>
          <linearGradient id="support-foil" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#b98d35" />
            <stop offset="0.32" stopColor="#e3c676" />
            <stop offset="0.5" stopColor="#f4e6b8" />
            <stop offset="0.7" stopColor="#d9b75f" />
            <stop offset="1" stopColor="#b98d35" />
          </linearGradient>
          <linearGradient id="support-skin" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0" stopColor="#c08a4a" />
            <stop offset="1" stopColor="#a06c31" />
          </linearGradient>
          <linearGradient id="support-shirt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#f0e2ba" />
          </linearGradient>
          <linearGradient id="support-screen" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#3a3022" />
            <stop offset="1" stopColor="#17130b" />
          </linearGradient>
          <radialGradient id="support-glow">
            <stop offset="0" stopColor="#f4dc94" stopOpacity="0.75" />
            <stop offset="1" stopColor="#f4dc94" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="support-shade">
            <stop offset="0" stopColor="#3c2a08" stopOpacity="0.26" />
            <stop offset="1" stopColor="#3c2a08" stopOpacity="0" />
          </radialGradient>
          <clipPath id="support-window">
            <rect x="198" y="52" width="244" height="506" rx="34" />
          </clipPath>
        </defs>

        <ellipse cx="320" cy="574" rx="260" ry="22" fill="url(#support-shade)" />

        {/* phone */}
        <rect x="186" y="40" width="268" height="530" rx="46" fill="url(#support-foil)" />
        <rect x="190" y="44" width="260" height="522" rx="42" fill="#17130b" />
        <rect x="198" y="52" width="244" height="506" rx="34" fill="url(#support-screen)" />
        <rect x="284" y="66" width="72" height="18" rx="9" fill="#0b0905" />
        <circle cx="342" cy="75" r="4" fill="#8f7440" />

        {/* person */}
        <g clipPath="url(#support-window)">
          <circle cx="320" cy="250" r="190" fill="url(#support-glow)" />
          <g className={styles.person}>
            <path d="M242 252c-6-66 32-110 78-110s84 44 78 110c-3 42 20 72 10 122-34 20-142 20-176 0-10-50 13-80 10-122Z" fill="#0f0c06" />
            <path d="M297 308h46v44c0 16-10 24-23 24s-23-8-23-24Z" fill="#8a5a26" />
            <path d="M297 350c-46 8-80 26-86 72l-20 160h258l-20-160c-6-46-40-64-86-72-4 18-12 26-23 26s-19-8-23-26Z" fill="url(#support-shirt)" />
            <path d="M297 350l-12 6 35 58 35-58-12-6c-4 18-12 26-23 26s-19-8-23-26Z" fill="url(#support-foil)" />
            <path d="M320 414v150M250 452c-6 34-8 68-6 104" stroke="#c9a047" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" />
            <g className={styles.head}>
              <path d="M264 236c0-40 25-64 56-64s56 24 56 64v24c0 38-26 66-56 66s-56-28-56-66Z" fill="url(#support-skin)" />
              <path d="M260 250c-4-52 20-88 60-88s64 36 60 88c-8-28-26-46-44-60-16 24-50 32-66 38-6 6-9 12-10 22Z" fill="#0f0c06" />
              <path d="M284 174c10-8 24-12 38-11" stroke="#8f7440" strokeWidth="3" strokeLinecap="round" />
              <path d="M284 238c5-5 13-6 19-3M338 235c6-3 14-2 19 3" stroke="#0f0c06" strokeWidth="4" strokeLinecap="round" />
              <g className={styles.eyes}>
                <circle cx="295" cy="254" r="5.2" fill="#0f0c06" />
                <circle cx="347" cy="254" r="5.2" fill="#0f0c06" />
              </g>
              <path d="M321 256c-2 10-7 15-5 19 2 3 5 3 9 2" stroke="#6f431a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M300 292c10 15 32 15 42 0-14 4-28 4-42 0Z" fill="#fffaf0" stroke="#6f2f12" strokeWidth="2.5" strokeLinejoin="round" />
              {/* headset */}
              <path d="M256 246c-6-58 24-98 64-98s70 40 64 98" stroke="url(#support-foil)" strokeWidth="10" strokeLinecap="round" />
              <rect x="244" y="234" width="22" height="46" rx="11" fill="url(#support-foil)" stroke="#7a5710" />
              <rect x="374" y="234" width="22" height="46" rx="11" fill="url(#support-foil)" stroke="#7a5710" />
              <path d="M386 278c-1 26-14 38-34 40" stroke="#d9b75f" strokeWidth="4" strokeLinecap="round" />
              <rect x="338" y="311" width="20" height="12" rx="6" fill="#e3c676" stroke="#7a5710" />
            </g>
          </g>
        </g>

        {/* waving arm, reaching out of the phone */}
        <path d="M404 400c18 34 40 56 72 58" stroke="#ecdcae" strokeWidth="50" strokeLinecap="round" />
        <g className={styles.wave}>
          <path d="M502 366l2-32" stroke="#a87437" strokeWidth="26" strokeLinecap="round" />
          <path d="M490 300l-8-34M502 296l-2-42M515 298l5-40M526 306l12-31" stroke="#b27c3e" strokeWidth="12.5" strokeLinecap="round" />
          <path d="M488 326l-20-15" stroke="#a87437" strokeWidth="13" strokeLinecap="round" />
          <rect x="482" y="294" width="50" height="50" rx="20" fill="#b27c3e" />
          <path d="M494 322c8 6 18 7 28 2" stroke="#7d4f20" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M478 456l20-84" stroke="#f6ebca" strokeWidth="46" strokeLinecap="round" />
          <path d="M478 362l44 11" stroke="#c9a047" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* greeting */}
        <g className={styles.bubble}>
          <path d="M36 146h176c11 0 18 7 18 18v52c0 11-7 18-18 18h-14l8 26-38-26H36c-11 0-18-7-18-18v-52c0-11 7-18 18-18Z" fill="#ffffff" stroke="#c9a047" strokeWidth="2.5" strokeLinejoin="round" />
          <g className={styles.dots} fill="#c9a047">
            <circle cx="100" cy="190" r="7" />
            <circle cx="124" cy="190" r="7" />
            <circle cx="148" cy="190" r="7" />
          </g>
          <text x="124" y="200" textAnchor="middle" className={styles.greeting}>
            {GREETING.map((letter, index) => (
              <tspan key={index} style={{ animationDelay: `${index * 90}ms` }}>
                {letter}
              </tspan>
            ))}
          </text>
        </g>

        {/* call */}
        <g stroke="#c9a047" strokeWidth="3">
          <circle className={styles.ring} cx="548" cy="142" r="52" />
          <circle className={`${styles.ring} ${styles.ringLate}`} cx="548" cy="142" r="52" />
        </g>
        <g className={styles.call}>
          <circle cx="548" cy="142" r="50" fill="url(#support-foil)" />
          <circle cx="548" cy="142" r="42" fill="#17130b" />
          <path
            transform="translate(524 118) scale(2)"
            d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.3 1.800.6 2.800.7a2 2 0 0 1 1.700 2Z"
            fill="#f4e6b8"
          />
        </g>

        {/* letter */}
        <path className={styles.trail} d="M20 494c30 12 52-4 64-32" stroke="#c9a047" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 11" />
        <g className={styles.letter}>
          <g transform="rotate(-10 120 412)">
            <rect x="68" y="376" width="104" height="72" rx="9" fill="url(#support-foil)" stroke="#8f7440" strokeWidth="1.5" />
            <path d="m72 384 48 36 48-36M72 442l34-32M168 442l-34-32" stroke="#7a5710" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* booked call */}
        <g transform="translate(8 -48)">
          <g className={styles.booked}>
            <rect x="520" y="478" width="96" height="88" rx="14" fill="#ffffff" stroke="#c9a047" strokeWidth="2.5" />
            <path d="M520 504v-12c0-8 6-14 14-14h68c8 0 14 6 14 14v12Z" fill="#17130b" />
            <path d="M544 470v16M592 470v16" stroke="#d9b75f" strokeWidth="6" strokeLinecap="round" />
            <path className={styles.tick} pathLength={1} d="m549 535 13 13 26-28" stroke="#b98d35" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      </svg>
      <button type="button" className={styles.toggle} onClick={() => setPaused(!paused)} aria-label={paused ? "Play animation" : "Pause animation"}>
        <span>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M8 5.500v13l11-6.500Z" /> : <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" />}
          </svg>
        </span>
      </button>
    </div>
  );
}
