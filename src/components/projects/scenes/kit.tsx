import type { ReactNode, SVGProps } from "react";

/* Shared drawing kit for the product scenes. Every scene is drawn on a 640 by 440 board. */

export const c = {
  white: "#ffffff",
  paper: "#faf8f3",
  tint: "#f3ecd9",
  line: "#e8e0cd",
  ink: "#17130b",
  muted: "#5c5546",
  gold: "#7a5710",
  mid: "#c9a047",
  light: "#f4e6b8",
};

/** Paint and filter references that are unique to one SVG element. */
export interface Paint {
  id: (name: string) => string;
  url: (name: string) => string;
}

export interface Scene {
  back: (paint: Paint) => ReactNode;
  front: (paint: Paint) => ReactNode;
}

export function Defs({ paint }: { paint: Paint }) {
  return (
    <defs>
      <linearGradient id={paint.id("foil")} x1="0" y1="0" x2="1" y2="0.35">
        <stop offset="0" stopColor="#b98d35" />
        <stop offset="0.28" stopColor="#e3c676" />
        <stop offset="0.46" stopColor="#f4e6b8" />
        <stop offset="0.64" stopColor="#d9b75f" />
        <stop offset="1" stopColor="#b98d35" />
      </linearGradient>
      <linearGradient id={paint.id("fade")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c9a047" stopOpacity="0.42" />
        <stop offset="1" stopColor="#c9a047" stopOpacity="0.02" />
      </linearGradient>
      <filter id={paint.id("shadow")} x="-20%" y="-50%" width="140%" height="220%">
        <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#3c2a08" floodOpacity="0.06" />
        <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#3c2a08" floodOpacity="0.13" />
      </filter>
      <filter id={paint.id("lift")} x="-30%" y="-100%" width="160%" height="320%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#3c2a08" floodOpacity="0.07" />
        <feDropShadow dx="0" dy="20" stdDeviation="18" floodColor="#3c2a08" floodOpacity="0.2" />
      </filter>
      {/* for small pieces, whose shadow is far larger than their own box */}
      <filter id={paint.id("pop")} x="-100%" y="-150%" width="300%" height="450%">
        <feDropShadow dx="0" dy="7" stdDeviation="7" floodColor="#3c2a08" floodOpacity="0.2" />
      </filter>
    </defs>
  );
}

/** A white surface that floats above the board. */
export function Panel({
  paint,
  x,
  y,
  w,
  h,
  r = 18,
  lift = false,
  fill = c.white,
}: {
  paint: Paint;
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  lift?: boolean;
  fill?: string;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      fill={fill}
      stroke={c.line}
      filter={paint.url(lift ? "lift" : "shadow")}
    />
  );
}

export function T({
  x,
  y,
  size = 14,
  weight = 500,
  fill = c.ink,
  anchor = "start",
  brand = false,
  children,
  ...rest
}: {
  x: number;
  y: number;
  size?: number;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  brand?: boolean;
  children: ReactNode;
} & Omit<SVGProps<SVGTextElement>, "x" | "y" | "fill">) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      textAnchor={anchor}
      style={brand ? { fontFamily: "var(--font-display)" } : undefined}
      {...rest}
    >
      {children}
    </text>
  );
}

export function Chip({
  x,
  y,
  w,
  h = 28,
  label,
  fill = c.white,
  stroke = c.line,
  color = c.muted,
  size = 13,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  fill?: string;
  stroke?: string;
  color?: string;
  size?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} stroke={stroke} />
      <T x={x + w / 2} y={y + h / 2 + size * 0.35} size={size} weight={600} fill={color} anchor="middle">
        {label}
      </T>
    </g>
  );
}

export function Tick({ x, y, color = c.gold, scale = 1 }: { x: number; y: number; color?: string; scale?: number }) {
  return (
    <path
      d="M-5 0 -1.5 3.5 5.5-4"
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill="none"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}
