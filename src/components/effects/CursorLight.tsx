"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { listenCursor, withFinePointer } from "./cursor";
import { drop, snap, spring, step, wake, type Spring } from "./motion";

const FIELDS =
  'textarea, select, [contenteditable="true"], input:not([type="checkbox"], [type="radio"], [type="range"], [type="button"], [type="submit"], [type="reset"])';
const CONTROLS = 'a[href], button:not(:disabled), [role="tab"], summary, label, input';
const MAGNETIC = ':is(a, button, [role="tab"]):is(.foil, .btn-outline), [data-magnetic]';
const PULL = 6;

const RING_RADIUS = 13.25;
const OPEN_RADIUS = 25.25;
const DISC_RADIUS = 37.25;

interface Magnet {
  x: Spring;
  y: Spring;
  light: Spring;
}

/**
 * A faint glow and a thin ring that follow the pointer, and the small lean of gold and outlined
 * buttons toward it. Mount once. Add data-cursor="View" (any short word) to show a foil disc.
 */
export function CursorLight() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const recheckRef = useRef<(() => void) | null>(null);
  const pathname = usePathname();

  useEffect(
    () =>
      withFinePointer(() => {
        const glow = glowRef.current!;
        const ring = ringRef.current!;
        const circle = circleRef.current!;
        const disc = discRef.current!;

        const ringX = spring();
        const ringY = spring();
        const glowX = spring();
        const glowY = spring();
        const radius = spring(RING_RADIUS);
        const fill = spring();
        const label = spring();
        const press = spring(1);
        const shown = spring();
        const clear = spring(1); // falls to 0 over form fields
        const magnets = new Map<HTMLElement, Magnet>();

        let x = 0;
        let y = 0;
        let present = false;
        let recheck = false;
        let leaning: HTMLElement | null = null;

        function inspect(target: Element | null) {
          const field = target?.closest(FIELDS);
          const tagged = field ? null : target?.closest("[data-cursor]");
          const word = tagged?.getAttribute("data-cursor") ?? "";
          const control = !field && !word && (tagged || target?.closest(CONTROLS));

          clear.target = field ? 0 : 1;
          label.target = word ? 1 : 0;
          if (word) disc.textContent = word;
          radius.target = word ? DISC_RADIUS : control ? OPEN_RADIUS : RING_RADIUS;
          fill.target = control ? 0.12 : 0;

          const magnetic = target?.closest<HTMLElement>(MAGNETIC) ?? null;
          leaning = magnetic && !magnetic.matches(":disabled") ? magnetic : null;
          if (leaning && !magnets.has(leaning)) {
            const centre = leaning.offsetWidth / 2;
            magnets.set(leaning, { x: spring(), y: spring(), light: spring(centre) });
          }
        }

        function lean(dt: number): boolean {
          let busy = false;
          for (const [element, magnet] of magnets) {
            if (!element.isConnected) {
              magnets.delete(element);
              continue;
            }
            const active = element === leaning;
            if (active) {
              const box = element.getBoundingClientRect();
              // The box already includes the current offset, so take it off to find the home centre.
              const dx = x - (box.left + box.width / 2 - magnet.x.value);
              const dy = y - (box.top + box.height / 2 - magnet.y.value);
              magnet.x.target = Math.max(-1, Math.min(1, dx / (box.width / 2 || 1))) * PULL;
              magnet.y.target = Math.max(-1, Math.min(1, dy / (box.height / 2 || 1))) * PULL * 0.7;
              magnet.light.target = x - box.left;
            } else {
              magnet.x.target = 0;
              magnet.y.target = 0;
            }
            const movedX = step(magnet.x, 15, dt);
            const movedY = step(magnet.y, 15, dt);
            const movedLight = step(magnet.light, 18, dt, 0.2);
            const moving = movedX || movedY || movedLight;
            busy ||= moving;
            element.style.translate = `${magnet.x.value.toFixed(2)}px ${magnet.y.value.toFixed(2)}px`;
            element.style.setProperty("--mx", `${magnet.light.value.toFixed(1)}px`);
            if (!active && !moving) {
              element.style.translate = "";
              magnets.delete(element);
            }
          }
          return busy;
        }

        function tick(dt: number): boolean {
          if (recheck) {
            recheck = false;
            if (present) inspect(document.elementFromPoint(x, y));
          }

          ringX.target = glowX.target = x;
          ringY.target = glowY.target = y;
          const moving = [
            step(ringX, 30, dt),
            step(ringY, 30, dt),
            step(glowX, 7, dt, 0.4),
            step(glowY, 7, dt, 0.4),
            step(radius, 20, dt),
            step(fill, 20, dt, 0.002),
            step(label, 20, dt, 0.002),
            step(press, 32, dt, 0.001),
            step(shown, 14, dt, 0.002),
            step(clear, 20, dt, 0.002),
          ].includes(true);
          const pulling = lean(dt);

          const word = label.value;
          ring.style.transform = `translate3d(${ringX.value}px, ${ringY.value}px, 0) scale(${press.value})`;
          ring.style.opacity = String(shown.value * clear.value);
          circle.setAttribute("r", radius.value.toFixed(2));
          circle.style.fillOpacity = String(fill.value);
          circle.style.strokeOpacity = String(1 - word);
          disc.style.opacity = String(word);
          disc.style.transform = `scale(${0.6 + 0.4 * word})`;
          glow.style.transform = `translate3d(${glowX.value}px, ${glowY.value}px, 0)`;
          glow.style.opacity = String(shown.value);

          return moving || pulling;
        }

        const stopListening = listenCursor({
          move(nextX, nextY, target) {
            x = nextX;
            y = nextY;
            if (!present) {
              present = true;
              // Appear where the pointer is instead of flying in from the corner.
              snap(ringX, x);
              snap(ringY, y);
              snap(glowX, x);
              snap(glowY, y);
              shown.target = 1;
            }
            inspect(target);
            wake(tick);
          },
          over(target) {
            if (!present) return;
            inspect(target);
            wake(tick);
          },
          hide() {
            if (!present) return;
            present = false;
            leaning = null;
            shown.target = 0;
            press.target = 1;
            wake(tick);
          },
          press(down) {
            press.target = down ? 0.85 : 1;
            wake(tick);
          },
          scroll() {
            if (!present) return;
            recheck = true;
            wake(tick);
          },
        });
        recheckRef.current = () => {
          recheck = true;
          wake(tick);
        };

        return () => {
          stopListening();
          drop(tick);
          recheckRef.current = null;
          for (const element of magnets.keys()) element.style.translate = "";
          magnets.clear();
          glow.style.opacity = "0";
          ring.style.opacity = "0";
        };
      }),
    [],
  );

  // A new page can put something else under a pointer that has not moved.
  useEffect(() => {
    const timer = window.setTimeout(() => recheckRef.current?.(), 450);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <div ref={glowRef} aria-hidden="true" className="cursor-glow" />
      <div ref={ringRef} aria-hidden="true" className="cursor-ring">
        <svg width="84" height="84" viewBox="-42 -42 84 84">
          <circle ref={circleRef} r={RING_RADIUS} />
        </svg>
        <div ref={discRef} className="cursor-disc foil" />
      </div>
    </>
  );
}

export default CursorLight;
