import { c, Chip, Panel, T, type Paint, type Scene } from "./kit";

function Ball({ paint, x, y, r }: { paint: Paint; x: number; y: number; r: number }) {
  const s = r / 34;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <radialGradient id={paint.id("ball")} cx="0.36" cy="0.3" r="0.78">
        <stop offset="0" stopColor="#d9b25a" />
        <stop offset="0.55" stopColor="#9a7120" />
        <stop offset="1" stopColor="#573d07" />
      </radialGradient>
      <circle r="34" fill={paint.url("ball")} />
      <g transform="rotate(-32)" fill="none" stroke={c.light}>
        <path d="M-4-33.8C6-14 6 14-4 33.8" strokeWidth="1.2" />
        <path d="M4-33.8C14-14 14 14 4 33.8" strokeWidth="1.2" />
        <path d="M0-34C10-14 10 14 0 34" strokeWidth="5" strokeDasharray="1.3 3.4" opacity="0.85" />
      </g>
      <ellipse cx="-13" cy="-15" rx="10" ry="6" fill={c.white} opacity="0.28" transform="rotate(-38 -13 -15)" />
    </g>
  );
}

function Racket({ paint, x, y }: { paint: Paint; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(40)`}>
      <clipPath id={paint.id("strings")}>
        <ellipse cx="0" cy="-20" rx="23" ry="30" />
      </clipPath>
      <ellipse cx="0" cy="-20" rx="23" ry="30" fill={c.white} />
      <g clipPath={paint.url("strings")} stroke={c.mid} strokeWidth="0.9">
        {[-18, -12, -6, 0, 6, 12, 18].map((v) => (
          <path key={`v${v}`} d={`M${v}-52V12`} />
        ))}
        {[-44, -38, -32, -26, -20, -14, -8, -2, 4].map((h) => (
          <path key={`h${h}`} d={`M-26 ${h}H26`} />
        ))}
      </g>
      <ellipse cx="0" cy="-20" rx="25" ry="32" fill="none" stroke={c.gold} strokeWidth="5" />
      <path d="M-15 6 -4 27V34H4V27L15 6" fill="none" stroke={c.gold} strokeWidth="4" strokeLinejoin="round" />
      <rect x="-5.5" y="30" width="11" height="32" rx="3" fill={c.ink} />
      <path d="M-5.5 40 5.5 36M-5.5 48 5.5 44M-5.5 56 5.5 52" stroke={c.mid} strokeWidth="1.4" />
      <rect x="-7" y="60" width="14" height="5" rx="2" fill={c.gold} />
    </g>
  );
}

function Shoe({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="0" cy="31" rx="48" ry="4" fill="#3c2a08" opacity="0.12" />
      {/* upper: heel counter, collar, tongue, then the slope down to the toe */}
      <path
        d="M-44 15C-47 -2-45-17-40-24C-33-25-28-17-19-15C-13-14-9-21-4-25L5-21C10-9 23 0 36 3C46 6 50 11 49 17Z"
        fill={c.white}
        stroke={c.gold}
        strokeWidth="2"
      />
      <path d="M-44 15C-47 0-45-13-42-20C-32-13-29 0-28 15Z" fill={c.mid} />
      <path d="M22 16C27 8 39 6 46 10C48 12 49 14 49 17Z" fill={c.light} stroke={c.gold} strokeWidth="1.6" />
      <path d="M-22 12C-8 11 6 4 15-5L23 1C13 11-4 17-22 12Z" fill={c.gold} />
      <path d="M-6-17 3-11M-1-21 8-15M5-13 13-7" stroke={c.ink} strokeWidth="2.2" fill="none" />
      {/* midsole and outsole */}
      <path d="M-45 15H49C52 22 46 27 38 27H-36C-43 27-47 23-45 15Z" fill={c.tint} stroke={c.gold} strokeWidth="2" />
      <path d="M-40 27C-34 30 34 30 42 26" fill="none" stroke={c.ink} strokeWidth="3" />
    </g>
  );
}

const tiles = [
  { x: 44, name: "Match ball", note: "Cricket", price: "₹1,299" },
  { x: 171, name: "Tour racket", note: "Tennis", price: "₹4,499" },
  { x: 298, name: "Road runner", note: "Running", price: "₹2,999" },
];

export const bayside: Scene = {
  back: (paint) => (
    <>
      <Panel paint={paint} x={22} y={30} w={462} h={382} r={22} />
      <T x={44} y={70} size={22} weight={700} brand>
        Bayside Sports
      </T>
      <T x={418} y={68} size={13} weight={600} fill={c.gold} anchor="end">
        Size guide
      </T>
      <Chip x={44} y={88} w={50} label="All" fill={c.ink} stroke={c.ink} color={c.white} />
      <Chip x={101} y={88} w={76} label="Cricket" />
      <Chip x={184} y={88} w={70} label="Tennis" />
      <Chip x={261} y={88} w={82} label="Running" />
      <Chip x={350} y={88} w={68} label="Golf" />
      {tiles.map((tile) => (
        <g key={tile.name}>
          <rect x={tile.x} y={132} width={120} height={210} rx={14} fill={c.white} stroke={c.line} />
          <rect x={tile.x + 6} y={138} width={108} height={122} rx={10} fill={c.paper} />
          <T x={tile.x + 12} y={284} size={14} weight={700}>
            {tile.name}
          </T>
          <T x={tile.x + 12} y={303} size={12} fill={c.muted}>
            {tile.note}
          </T>
          <T x={tile.x + 12} y={328} size={15} weight={700}>
            {tile.price}
          </T>
          <circle cx={tile.x + 100} cy={323} r={11} fill={c.tint} />
          <path d={`M${tile.x + 95} 323h10M${tile.x + 100} 318v10`} stroke={c.gold} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <Ball paint={paint} x={104} y={199} r={36} />
      <Racket paint={paint} x={229} y={197} />
      <Shoe x={357} y={196} />
      <T x={44} y={381} size={13} weight={600}>
        Shoe size
      </T>
      {["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"].map((size, i) => (
        <Chip
          key={size}
          x={128 + i * 59}
          y={362}
          w={52}
          label={size}
          size={12}
          fill={size === "UK 9" ? c.tint : c.white}
          stroke={size === "UK 9" ? c.gold : c.line}
          color={size === "UK 9" ? c.ink : c.muted}
        />
      ))}
    </>
  ),
  front: (paint) => (
    <>
      <Panel paint={paint} x={436} y={52} w={180} h={340} r={20} lift />
      <T x={454} y={87} size={18} weight={700}>
        Your cart
      </T>
      <T x={454} y={107} size={12} fill={c.muted}>
        2 items
      </T>
      <path d="M454 122H598M454 196H598M454 270H598" stroke={c.line} />
      <rect x="454" y="136" width="48" height="48" rx="10" fill={c.paper} />
      <Ball paint={{ ...paint, id: (n) => paint.id(`m${n}`), url: (n) => paint.url(`m${n}`) }} x={478} y={160} r={16} />
      <T x={512} y={149} size={12} weight={700}>
        Match ball
      </T>
      <T x={512} y={165} size={11} fill={c.muted}>
        Size 5
      </T>
      <T x={512} y={182} size={12} weight={600}>
        ₹1,299
      </T>
      <rect x="454" y="210" width="48" height="48" rx="10" fill={c.paper} />
      <Shoe x={478} y={232} s={0.42} />
      <T x={512} y={223} size={12} weight={700}>
        Runner
      </T>
      <T x={512} y={239} size={11} fill={c.muted}>
        UK 9
      </T>
      <T x={512} y={256} size={12} weight={600}>
        ₹2,999
      </T>
      <T x={454} y={300} size={13} fill={c.muted}>
        Total
      </T>
      <T x={598} y={300} size={18} weight={700} anchor="end">
        ₹4,298
      </T>
      <rect x="454" y="316" width="144" height="42" rx="21" fill={paint.url("foil")} />
      <T x={526} y={342} size={14} weight={700} anchor="middle">
        Checkout
      </T>
      <T x={526} y={378} size={11} fill={c.muted} anchor="middle">
        No account needed
      </T>
    </>
  ),
};
