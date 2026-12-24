/** Flat drawing of the four sprint plates, used where WebGL is missing. */
export function PlateStack({ idPrefix, className = "" }: { idPrefix: string; className?: string }) {
  const face = `${idPrefix}-face`;
  return (
    <svg viewBox="0 0 240 260" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={face} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b98d35" />
          <stop offset="0.45" stopColor="#f4e6b8" />
          <stop offset="1" stopColor="#c9a047" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="232" rx="92" ry="16" fill="#17130b" opacity="0.06" />
      {[180, 140, 100, 60].map((y) => (
        <g key={y}>
          <path d={`M28 ${y} L120 ${y + 46} L212 ${y} V${y + 12} L120 ${y + 58} L28 ${y + 12}Z`} fill="#8f7440" />
          <path d={`M120 ${y + 46} L212 ${y} V${y + 12} L120 ${y + 58}Z`} fill="#7a5710" />
          <path d={`M120 ${y - 46} L212 ${y} L120 ${y + 46} L28 ${y}Z`} fill={`url(#${face})`} stroke="#fff6da" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}
