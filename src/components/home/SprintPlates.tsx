import { clamp, easeOutCubic, range } from "@/lib/scroll";
import {
  BEVEL,
  GROUND,
  HALF_DEPTH,
  HALF_WIDTH,
  VIEW_HEIGHT,
  VIEW_WIDTH,
  box,
  circle,
  line,
  plateTop,
  project,
  ringPath,
  slab,
} from "./plateGeometry";

const PLATES = [0, 1, 2, 3];
const viewBox = `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`;

/** What is cut into the top of each week's plate. Coordinates match the WebGL engraving. */
function engraving(plate: number): { lines: string; fine: string; marks: string } {
  const z = plateTop(plate);
  if (plate === 0) {
    // Week 1: a wireframe grid with dimension marks.
    const steps = (limit: number) => {
      const count = Math.floor(limit * 7);
      return Array.from({ length: count * 2 + 1 }, (_, i) => (i - count) / 7);
    };
    const fine = [
      ...steps(HALF_WIDTH).map((x) => line(z, [x, -HALF_DEPTH], [x, HALF_DEPTH])),
      ...steps(HALF_DEPTH).map((y) => line(z, [-HALF_WIDTH, y], [HALF_WIDTH, y])),
    ].join("");
    const lines = [
      box(z, -2 / 7, 1 / 7, 3 / 7, 2 / 7),
      line(z, [-5 / 7, -1 / 7], [1 / 7, 3 / 7]),
      line(z, [-5 / 7, 3 / 7], [1 / 7, -1 / 7]),
      box(z, 4 / 7, 1 / 7, 1 / 7, 2 / 7),
    ].join("");
    const marks = [
      line(z, [-5 / 7, -0.45], [5 / 7, -0.45]),
      ...[-5 / 7, 1 / 7, 5 / 7].map((x) => line(z, [x, -0.5], [x, -0.4])),
      line(z, [0.77, -2 / 7], [0.77, 3 / 7]),
      ...[-2 / 7, 3 / 7].map((y) => line(z, [0.73, y], [0.81, y])),
    ].join("");
    return { lines, fine, marks };
  }
  if (plate === 1) {
    // Week 2: interface blocks.
    const lines = [
      box(z, -0.43, 0.22, 0.28, 0.19),
      box(z, 0.36, 0.22, 0.31, 0.19),
      box(z, -0.18, -0.31, 0.53, 0.11),
      line(z, [-0.71, 0.015], [0.27, 0.015]),
      box(z, 0.56, -0.31, 0.11, 0.11),
    ].join("");
    const fine = [
      line(z, [-0.63, 0.31], [-0.27, 0.31]),
      line(z, [-0.63, 0.22], [-0.36, 0.22]),
      line(z, [0.13, 0.31], [0.59, 0.31]),
      line(z, [0.13, 0.22], [0.47, 0.22]),
      line(z, [0.13, 0.13], [0.53, 0.13]),
      line(z, [-0.63, -0.31], [0.03, -0.31]),
      circle(z, -0.55, 0.11, 0.045),
    ].join("");
    const marks = box(z, 0.19, -0.31, 0.11, 0.05);
    return { lines, fine, marks };
  }
  if (plate === 2) {
    // Week 3: services, connected.
    const nodes = [
      [-0.58, 0.31],
      [-0.08, 0.02],
      [0.48, 0.34],
      [0.3, -0.33],
    ] as const;
    const lines = [
      line(z, nodes[0], nodes[1]),
      line(z, nodes[1], nodes[2]),
      line(z, nodes[1], nodes[3]),
      ...nodes.map(([x, y]) => circle(z, x, y, 0.07)),
    ].join("");
    const fine = [
      line(z, nodes[0], [-0.55, -0.3], nodes[3]),
      line(z, nodes[2], [0.68, -0.05], nodes[3]),
      circle(z, -0.55, -0.3, 0.035),
      circle(z, 0.68, -0.05, 0.035),
      circle(z, nodes[1][0], nodes[1][1], 0.13),
    ].join("");
    const marks = nodes.map(([x, y]) => circle(z, x, y, 0.025)).join("");
    return { lines, fine, marks };
  }
  // Week 4: a polished face with a check seal.
  const lines = [
    circle(z, 0.12, -0.02, 0.39),
    line(z, [-0.05, -0.02], [0.07, -0.14], [0.3, 0.13]),
  ].join("");
  const fine = [
    circle(z, 0.12, -0.02, 0.32),
    ringPath(z, BEVEL + 0.07),
    ...Array.from({ length: 36 }, (_, i) => {
      const angle = (i / 36) * Math.PI * 2;
      const at = (radius: number) =>
        [0.12 + Math.cos(angle) * radius, -0.02 + Math.sin(angle) * radius] as const;
      return line(z, at(0.42), at(i % 3 === 0 ? 0.49 : 0.455));
    }),
  ].join("");
  const marks = [
    line(z, [-0.74, 0.02], [-0.44, 0.42]),
    line(z, [-0.74, -0.24], [-0.56, 0]),
  ].join("");
  return { lines, fine, marks };
}

const tones = {
  white: { top: ["#ffffff", "#fbf7ec"], left: ["#f5f0e4", "#e9e1cc"], right: ["#ded5bd", "#ccc0a1"] },
  pale: { top: ["#fdf7e0", "#f1dfa2"], left: ["#ead390", "#d8b965"], right: ["#c9a552", "#b38d3b"] },
  foil: { top: ["#d9b45c", "#c59a40"], left: ["#c79d46", "#9d7428"], right: ["#96701f", "#765512"] },
};

/** The four week plates. Server rendered in the finished, all-gold state. */
export function SprintPlates({ id, className = "" }: { id: string; className?: string }) {
  const uid = (name: string) => `${id}-${name}`;
  const url = (name: string) => `url(#${uid(name)})`;
  const sweepAt = project(0, 0, plateTop(3));
  const floor = project(0.08, 0.02, GROUND);

  return (
    <svg
      viewBox={viewBox}
      className={`block h-full w-full overflow-visible ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {Object.entries(tones).flatMap(([tone, faces]) =>
          Object.entries(faces).map(([face, [from, to]]) => (
            <linearGradient
              key={`${tone}-${face}`}
              id={uid(`${tone}-${face}`)}
              x1="0"
              y1="0"
              x2="1"
              y2={face === "top" ? "0.55" : "0.2"}
            >
              <stop offset="0" stopColor={from} />
              {tone === "foil" && face === "top" ? (
                <>
                  <stop offset="0.3" stopColor="#ebd189" />
                  <stop offset="0.48" stopColor="#fbefc4" />
                  <stop offset="0.68" stopColor="#dfc068" />
                </>
              ) : null}
              <stop offset="1" stopColor={to} />
            </linearGradient>
          )),
        )}
        <radialGradient id={uid("shadow")}>
          <stop offset="0" stopColor="#5c3b0c" stopOpacity="0.34" />
          <stop offset="0.55" stopColor="#5c3b0c" stopOpacity="0.17" />
          <stop offset="1" stopColor="#5c3b0c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={uid("glint")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fffdf2" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fffdf2" stopOpacity="0.92" />
          <stop offset="1" stopColor="#fffdf2" stopOpacity="0" />
        </linearGradient>
        {PLATES.map((plate) => (
          <clipPath key={plate} id={uid(`face-${plate}`)}>
            <path d={slab(plate).top} />
          </clipPath>
        ))}
      </defs>

      <ellipse data-shadow cx={floor[0]} cy={floor[1]} rx="500" ry="210" fill={url("shadow")} />

      {PLATES.map((plate) => {
        const shape = slab(plate);
        const cut = engraving(plate);
        return (
          <g key={plate} data-plate={plate}>
            <path
              data-layer="wire"
              d={shape.wire}
              pathLength={1}
              fill="none"
              stroke="#a47d2b"
              strokeWidth="2.4"
              strokeDasharray="1"
              strokeDashoffset="0"
              opacity="0"
            />
            {(["white", "pale", "foil"] as const).map((tone) => (
              <g key={tone} data-layer={tone} opacity={tone === "foil" ? 1 : 0}>
                <path d={shape.left} fill={url(`${tone}-left`)} />
                <path d={shape.right} fill={url(`${tone}-right`)} />
                <path d={shape.bevel} fill={url(`${tone}-top`)} />
                <path d={shape.top} fill={url(`${tone}-top`)} />
              </g>
            ))}
            <g data-layer="detail">
              {/* Thin light along the top edge and a darker seam underneath. */}
              <path d={shape.top} fill="none" stroke="#fffbea" strokeWidth="2.6" />
              <path d={shape.lowerEdge} fill="none" stroke="#6e4e0e" strokeOpacity="0.45" strokeWidth="1.6" />
              <path d={shape.crest} fill="none" stroke="#fff6d2" strokeWidth="2.4" strokeLinecap="round" />
              <g clipPath={url(`face-${plate}`)} fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d={cut.fine} stroke="#7a5710" strokeOpacity="0.3" strokeWidth="1.3" />
                <path d={cut.lines} stroke="#fffdf0" strokeOpacity="0.85" strokeWidth="2.6" transform="translate(0 2.4)" />
                <path d={cut.lines} stroke="#6b4a0b" strokeOpacity="0.72" strokeWidth="2.4" />
                <path d={cut.marks} stroke="#6b4a0b" strokeOpacity="0.55" strokeWidth="1.8" />
              </g>
            </g>
            {plate < 3 ? (
              <path data-layer="covered" d={shape.top} fill="#543604" opacity="0.2" />
            ) : null}
            {plate === 3 ? (
              <g clipPath={url("face-3")}>
                <rect
                  data-glint
                  x={sweepAt[0] - 110}
                  y={sweepAt[1] - 280}
                  width="220"
                  height="560"
                  fill={url("glint")}
                  opacity="0"
                />
              </g>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

/** The plinth under the stack: two thin outlines on the floor. */
export function PlateFloor() {
  return (
    <svg viewBox={viewBox} className="block h-full w-full overflow-visible" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#c9a047">
        <path d={ringPath(GROUND, 0, 1.3)} strokeOpacity="0.55" strokeWidth="1.3" />
        <path d={ringPath(GROUND, 0, 1.52)} strokeOpacity="0.28" strokeWidth="1.3" />
        {([[1, 0], [-1, 0], [0, 1], [0, -1]] as const).map(([x, y]) => (
          <path
            key={`${x}${y}`}
            d={line(
              GROUND,
              [x * HALF_WIDTH * 1.3, y * HALF_DEPTH * 1.3],
              [x * HALF_WIDTH * 1.62, y * HALF_DEPTH * 1.7],
            )}
            strokeOpacity="0.55"
            strokeWidth="1.3"
          />
        ))}
      </g>
    </svg>
  );
}

/** Dashed slots showing where each plate will land. */
export function PlateSlots() {
  return (
    <svg viewBox={viewBox} className="block h-full w-full overflow-visible" aria-hidden="true" focusable="false">
      {PLATES.map((plate) => (
        <path
          key={plate}
          data-slot={plate}
          d={slab(plate).wire}
          fill="none"
          stroke="#8f7440"
          strokeWidth="1.7"
          strokeDasharray="6 7"
          opacity="0"
        />
      ))}
      {/* The outline of the plate on its way down, drawn where it will sit. */}
      {PLATES.map((plate) => (
        <path
          key={plate}
          data-trace={plate}
          d={slab(plate).wire}
          pathLength={1}
          fill="none"
          stroke="#a47d2b"
          strokeWidth="2.6"
          strokeDasharray="1"
          strokeDashoffset="1"
          opacity="0"
        />
      ))}
    </svg>
  );
}

const set = (element: Element | null, name: string, value: number) =>
  element?.setAttribute(name, value.toFixed(3));

/** Writes a sprint progress of 0 to 1 straight into the drawings under `root`. */
export function paintPlates(root: Element, progress: number): void {
  const foil = range(progress, 0.9, 0.96);
  const glint = range(progress, 0.91, 1);

  root.querySelectorAll("[data-slot]").forEach((slot) => {
    const arrival = clamp(progress * 4 - Number(slot.getAttribute("data-slot")));
    set(slot, "opacity", 0.8 * (1 - range(arrival, 0.3, 0.8)));
  });
  root.querySelectorAll("[data-trace]").forEach((trace) => {
    const arrival = clamp(progress * 4 - Number(trace.getAttribute("data-trace")));
    set(trace, "stroke-dashoffset", 1 - range(arrival, 0, 0.45));
    set(trace, "opacity", arrival > 0 ? 1 - range(arrival, 0.55, 0.85) : 0);
  });
  set(root.querySelector("[data-shadow]"), "opacity", easeOutCubic(progress * 4));

  root.querySelectorAll("[data-plate]").forEach((group) => {
    const plate = Number(group.getAttribute("data-plate"));
    const arrival = clamp(progress * 4 - plate);
    const layer = (name: string) => group.querySelector(`[data-layer="${name}"]`);

    group.setAttribute("transform", `translate(0 ${(-(1 - easeOutCubic(arrival)) * 140).toFixed(1)})`);
    set(group, "opacity", range(arrival, 0, 0.18));
    set(layer("wire"), "stroke-dashoffset", 1 - range(arrival, 0, 0.45));
    set(layer("wire"), "opacity", 1 - range(arrival, 0.6, 0.85));
    set(layer("white"), "opacity", range(arrival, 0.3, 0.55));
    set(layer("pale"), "opacity", range(arrival, 0.6, 0.95));
    set(layer("foil"), "opacity", foil);
    set(layer("detail"), "opacity", range(arrival, 0.35, 0.65));
    set(layer("covered"), "opacity", 0.2 * easeOutCubic(progress * 4 - plate - 1));
  });

  const light = root.querySelector("[data-glint]");
  set(light, "opacity", Math.sin(glint * Math.PI));
  light?.setAttribute("transform", `translate(${(-380 + glint * 760).toFixed(1)} 0)`);
}
