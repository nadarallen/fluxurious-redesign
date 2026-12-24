import type { ReactNode } from "react";
import styles from "./about.module.css";

/*
 * An isometric studio table, drawn from one set of table coordinates.
 * x runs down to the right, y down to the left, z straight up. Each face gets an
 * SVG matrix, so everything on it is drawn as ordinary flat shapes.
 */
const C = 0.866;
const S = 0.5;

const onTop = (z: number) => `matrix(${C} ${S} ${-C} ${S} 0 ${-z})`;
const onFaceX = (x: number, z: number) => `matrix(${-C} ${S} 0 1 ${x * C} ${x * S - z})`;
const onFaceY = (y: number, z: number) => `matrix(${C} ${S} 0 1 ${-y * C} ${y * S - z})`;
const point = (x: number, y: number, z: number) => `${(x - y) * C} ${(x + y) * S - z}`;

type SlabProps = {
  x: number;
  y: number;
  w: number;
  d: number;
  z: number;
  h: number;
  r?: number;
  side: string;
  fill: string;
  edge?: string;
  children?: ReactNode;
};

/** A rounded block: the side colour stacked a pixel at a time, then the lid. */
function Slab({ x, y, w, d, z, h, r = 8, side, fill, edge, children }: SlabProps) {
  return (
    <g>
      {Array.from({ length: h }, (_, i) => (
        <rect key={i} transform={onTop(z + i)} x={x} y={y} width={w} height={d} rx={r} fill={side} />
      ))}
      <g transform={onTop(z + h)}>
        <rect x={x} y={y} width={w} height={d} rx={r} fill={fill} stroke={edge} strokeWidth="1" />
        {children}
      </g>
    </g>
  );
}

function Leg({ x, y, height }: { x: number; y: number; height: number }) {
  return (
    <>
      <path d={`M${point(x, y, 0)} L${point(x, y, height)}`} stroke="#8f7440" strokeWidth="6" strokeLinecap="round" />
      <path d={`M${point(x, y, 3)} L${point(x, y, height)}`} stroke="#e3c676" strokeWidth="1.5" strokeLinecap="round" />
    </>
  );
}

/** A chair centred on (x, y). `back` says which edge carries the backrest. */
function Chair({ x, y, back }: { x: number; y: number; back: "-x" | "+x" | "-y" | "+y" }) {
  const half = 33;
  const isX = back.endsWith("x");
  const sign = back.startsWith("-") ? -1 : 1;
  const depth = (isX ? x : y) + sign * (half - 4);
  const along = isX ? y : x;

  const rest = (
    <g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          transform={isX ? onFaceX(depth - 5 + i, 112) : onFaceY(depth - 5 + i, 112)}
          x={along - half + 2}
          y="0"
          width={half * 2 - 4}
          height="38"
          rx="17"
          fill={i === 5 ? "url(#studio-cushion)" : "#a8802f"}
        />
      ))}
      <rect
        transform={isX ? onFaceX(depth, 112) : onFaceY(depth, 112)}
        x={along - half + 9}
        y="7"
        width={half * 2 - 18}
        height="24"
        rx="11"
        fill="none"
        stroke="#fffaf0"
        strokeWidth="1.2"
      />
    </g>
  );
  const posts = [-18, 18].map((offset) => {
    const px = isX ? depth : along + offset;
    const py = isX ? along + offset : depth;
    return <path key={offset} d={`M${point(px, py, 46)} L${point(px, py, 80)}`} stroke="#8f7440" strokeWidth="4" />;
  });
  const behind = back.startsWith("-");

  return (
    <g>
      <ellipse transform={onTop(0)} cx={x} cy={y} rx="44" ry="44" fill="url(#studio-shadow)" />
      {behind && (
        <>
          {posts}
          {rest}
        </>
      )}
      <Leg x={x - 24} y={y - 24} height={42} />
      <Leg x={x + 24} y={y - 24} height={42} />
      <Leg x={x - 24} y={y + 24} height={42} />
      <Leg x={x + 24} y={y + 24} height={42} />
      <Slab x={x - half} y={y - half} w={half * 2} d={half * 2} z={40} h={8} r={18} side="#b98d35" fill="#ffffff" edge="#d9c48a">
        <rect x={x - half + 7} y={y - half + 7} width={half * 2 - 14} height={half * 2 - 14} rx="13" fill="url(#studio-cushion)" />
      </Slab>
      {!behind && (
        <>
          {posts}
          {rest}
        </>
      )}
    </g>
  );
}

const PLATES = [
  { z: 80, side: "#6f4f0e", from: "#a27a28", to: "#c9a047" },
  { z: 104, side: "#8a6618", from: "#b98d35", to: "#dcbc66" },
  { z: 128, side: "#a27a28", from: "#cda84f", to: "#efdc9e" },
  { z: 152, side: "#b98d35", from: "#e3c676", to: "#fbf1cd" },
];

export function StudioScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-328 -256 656 500" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="studio-shadow">
          <stop offset="0" stopColor="#3c2a08" stopOpacity="0.2" />
          <stop offset="1" stopColor="#3c2a08" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="studio-table" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f6f1e3" />
        </linearGradient>
        <linearGradient id="studio-cushion" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4e6b8" />
          <stop offset="1" stopColor="#d2ad58" />
        </linearGradient>
        <linearGradient id="studio-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f3ecd9" />
        </linearGradient>
        {PLATES.map((plate, i) => (
          <linearGradient key={plate.z} id={`studio-plate-${i}`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={plate.from} />
            <stop offset="0.55" stopColor={plate.to} />
            <stop offset="1" stopColor={plate.from} />
          </linearGradient>
        ))}
      </defs>

      {/* rug */}
      <g transform={onTop(0)}>
        <circle r="262" fill="#faf8f3" />
        <circle r="262" stroke="#e8e0cd" strokeWidth="1.2" />
        <circle r="248" stroke="#c9a047" strokeWidth="0.8" strokeDasharray="2 7" />
        <rect x="-190" y="-150" width="400" height="320" rx="80" fill="url(#studio-shadow)" />
      </g>

      <Chair x={-214} y={-6} back="-x" />
      <Chair x={6} y={-172} back="-y" />

      {/* table */}
      <Leg x={-150} y={-106} height={66} />
      <Leg x={150} y={-106} height={66} />
      <Leg x={-150} y={106} height={66} />
      <Leg x={150} y={106} height={66} />
      <Slab x={-176} y={-132} w={352} d={264} z={60} h={10} r={44} side="#c9a047" fill="url(#studio-table)" edge="#c9a047">
        <rect x="-167" y="-123" width="334" height="246" rx="36" stroke="#e8e0cd" strokeWidth="1" />
      </Slab>

      {/* paper sketches */}
      <g transform={onTop(70.5)}>
        <g transform="rotate(14 84 -76)">
          <rect x="52" y="-116" width="70" height="88" rx="4" fill="#ffffff" stroke="#d8cba6" />
          <rect x="60" y="-106" width="54" height="22" rx="3" stroke="#8f7440" />
          <path d="M60 -106 114 -84M114 -106 60 -84" stroke="#c9a047" strokeWidth="0.8" />
          <path d="M60 -74h40M60 -66h52M60 -58h30" stroke="#8f7440" strokeWidth="1.2" />
          <rect x="60" y="-49" width="24" height="12" rx="6" fill="#e3c676" />
        </g>
        <g transform="rotate(-9 122 -62)">
          <rect x="90" y="-102" width="68" height="86" rx="4" fill="#ffffff" stroke="#d8cba6" />
          <rect x="98" y="-93" width="52" height="8" rx="2" fill="#f4e6b8" />
          <rect x="98" y="-78" width="24" height="30" rx="3" stroke="#8f7440" />
          <rect x="126" y="-78" width="24" height="30" rx="3" stroke="#8f7440" />
          <path d="M98 -38h52M98 -30h36" stroke="#8f7440" strokeWidth="1.2" />
          <circle cx="146" cy="-30" r="5" stroke="#c9a047" />
        </g>
        <path d="M62 -18 140 -34" stroke="#7a5710" strokeWidth="5" strokeLinecap="round" />
        <path d="M62 -18 50 -15.5" stroke="#e3c676" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* cup and saucer */}
      <g>
        <circle transform={onTop(71)} cx="26" cy="104" r="24" fill="#ffffff" stroke="#c9a047" />
        {Array.from({ length: 18 }, (_, i) => (
          <circle key={i} transform={onTop(72 + i)} cx="26" cy="104" r="15" fill="#e3c676" />
        ))}
        <circle transform={onTop(90)} cx="26" cy="104" r="15" fill="#ffffff" stroke="#b98d35" strokeWidth="1.5" />
        <circle transform={onTop(90)} cx="26" cy="104" r="10.5" fill="#7a5710" />
      </g>

      {/* shared board with the four plates */}
      <Slab x={-78} y={-78} w={156} d={156} z={70} h={4} r={16} side="#b98d35" fill="#fdfbf5" edge="#c9a047">
        <path d="M-52 -78V78M-26 -78V78M0 -78V78M26 -78V78M52 -78V78M-78 -52H78M-78 -26H78M-78 0H78M-78 26H78M-78 52H78" stroke="#e8e0cd" strokeWidth="0.8" />
        <rect x="-50" y="-50" width="108" height="108" rx="24" fill="url(#studio-shadow)" />
      </Slab>
      {[
        [46, -46],
        [46, 46],
        [-46, 46],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${point(x, y, 74)} L${point(x, y, 160)}`} stroke="#8f7440" strokeWidth="0.9" strokeDasharray="2 4" />
      ))}
      {PLATES.map((plate, i) => (
        <g key={plate.z} className={styles.plate} style={{ animationDelay: `${120 + i * 130}ms` }}>
          <Slab x={-46} y={-46} w={92} d={92} z={plate.z} h={8} r={14} side={plate.side} fill={`url(#studio-plate-${i})`} edge="#fff6da">
            <rect x="-38" y="-38" width="76" height="76" rx="9" stroke="#fffaf0" strokeOpacity="0.75" />
            {Array.from({ length: i + 1 }, (_, mark) => (
              <circle key={mark} cx={-28 + mark * 10} cy="28" r="2.6" fill="#17130b" />
            ))}
          </Slab>
        </g>
      ))}

      {/* laptop, facing the front */}
      <Slab x={-166} y={44} w={92} d={64} z={70} h={4} r={7} side="#8f7440" fill="#efe7d2">
        <rect x="-158" y="50" width="76" height="30" rx="3" fill="#ffffff" />
        <path d="M-154 57h68M-154 65h68M-154 73h68" stroke="#c9a047" strokeWidth="2.4" strokeDasharray="6 3" />
        <rect x="-134" y="86" width="28" height="16" rx="3" stroke="#8f7440" />
      </Slab>
      <g>
        {[0, 1, 2].map((i) => (
          <rect key={i} transform={onFaceY(41 + i, 142)} x="-166" y="0" width="92" height="68" rx="7" fill="#8f7440" />
        ))}
        <g transform={onFaceY(44, 142)}>
          <rect x="-166" width="92" height="68" rx="7" fill="#17130b" />
          <rect x="-162" y="4" width="84" height="60" rx="3" fill="url(#studio-screen)" />
          <path d="M-162 14h84" stroke="#e8e0cd" />
          <circle cx="-156" cy="9" r="1.8" fill="#c9a047" />
          <circle cx="-150" cy="9" r="1.8" fill="#c9a047" />
          <path d="M-155 22h34M-155 29h24" stroke="#17130b" strokeWidth="3" strokeLinecap="round" />
          <rect x="-155" y="36" width="22" height="8" rx="4" fill="#d9b75f" />
          <rect x="-113" y="20" width="30" height="24" rx="3" fill="#f4e6b8" />
          <path d="m-111 40 8-9 6 5 9-11" stroke="#7a5710" strokeWidth="1.3" />
          <rect x="-155" y="50" width="22" height="10" rx="2" stroke="#c9a047" />
          <rect x="-130" y="50" width="22" height="10" rx="2" stroke="#c9a047" />
          <rect x="-105" y="50" width="22" height="10" rx="2" stroke="#c9a047" />
        </g>
      </g>

      {/* phone */}
      <Slab x={108} y={36} w={42} d={80} z={70} h={5} r={10} side="#8f7440" fill="#17130b">
        <rect x="111" y="39" width="36" height="74" rx="7" fill="url(#studio-screen)" />
        <rect x="122" y="42" width="14" height="3" rx="1.5" fill="#17130b" />
        <circle cx="129" cy="62" r="10" stroke="#e8e0cd" strokeWidth="3.5" />
        <path d="M129 52a10 10 0 1 1-10 10" stroke="#b98d35" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M116 81h26M116 88h18" stroke="#8f7440" strokeWidth="2" strokeLinecap="round" />
        <rect x="116" y="96" width="26" height="10" rx="5" fill="#d9b75f" />
      </Slab>

      <Chair x={222} y={-10} back="+x" />
      <Chair x={-18} y={180} back="+y" />
    </svg>
  );
}
