import { c, Chip, Panel, T, type Scene } from "./kit";

/* A round brilliant in side view: table, crown facets, girdle and pavilion. */
const stone: [points: string, fill: string][] = [
  ["282,74 358,74 342,88 298,88", "#ffffff"],
  ["282,74 298,88 262,108 246,108", "#f7efd8"],
  ["358,74 342,88 378,108 394,108", "#e9d9a8"],
  ["298,88 320,108 262,108", "#fffdf6"],
  ["298,88 342,88 320,108", "#efe2bb"],
  ["342,88 378,108 320,108", "#fbf5e4"],
  ["246,108 262,108 290,142", "#e4cf94"],
  ["262,108 320,108 290,142", "#fffaf0"],
  ["290,142 320,108 320,172", "#d9bd70"],
  ["320,108 350,142 320,172", "#f6ecce"],
  ["320,108 378,108 350,142", "#e9d7a3"],
  ["378,108 394,108 350,142", "#fffdf6"],
  ["246,108 290,142 320,172", "#f8f0da"],
  ["394,108 350,142 320,172", "#c9a047"],
];

export const bling: Scene = {
  back: (paint) => (
    <>
      <g fill="none" stroke={c.mid} strokeOpacity="0.35">
        <circle cx="320" cy="222" r="170" />
        <circle cx="320" cy="222" r="214" strokeDasharray="1 9" strokeLinecap="round" strokeWidth="2" />
      </g>
      <T x={34} y={58} size={22} weight={700} brand>
        BlingxBeyond
      </T>
      <T x={34} y={80} size={13} fill={c.muted}>
        The solitaire collection
      </T>
      {/* two more views of the same ring */}
      {[0, 1].map((i) => {
        const y = 42 + i * 82;
        return (
          <g key={i}>
            <rect x={534} y={y} width={72} height={72} rx={14} fill={c.white} stroke={i === 0 ? c.gold : c.line} filter={paint.url("shadow")} />
            {i === 0 ? (
              <>
                <circle cx={570} cy={y + 44} r="17" fill="none" stroke={c.mid} strokeWidth="4" />
                <path d={`M561 ${y + 21}l4-6h10l4 6-9 9Z`} fill={c.light} stroke={c.gold} />
              </>
            ) : (
              <>
                <ellipse cx={570} cy={y + 42} rx="24" ry="11" fill="none" stroke={c.mid} strokeWidth="4" />
                <path d={`M562 ${y + 29}l8-8 8 8-8 7Z`} fill={c.light} stroke={c.gold} />
              </>
            )}
          </g>
        );
      })}
    </>
  ),
  front: (paint) => (
    <>
      <ellipse cx="320" cy="348" rx="104" ry="8" fill="#3c2a08" opacity="0.1" />
      {/* band */}
      <linearGradient id={paint.id("band")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f4e6b8" />
        <stop offset="0.24" stopColor="#c99f46" />
        <stop offset="0.46" stopColor="#8a6419" />
        <stop offset="0.66" stopColor="#e9d18c" />
        <stop offset="0.84" stopColor="#b98d35" />
        <stop offset="1" stopColor="#7a5710" />
      </linearGradient>
      <path
        d="M320 140a104 104 0 1 0 .1 0ZM320 160a86 85 0 1 1-.1 0Z"
        fill={paint.url("band")}
        fillRule="evenodd"
        filter={paint.url("shadow")}
      />
      <circle cx="320" cy="244" r="97" fill="none" stroke="#fff6da" strokeWidth="2.5" strokeDasharray="120 180 60 260" strokeLinecap="round" />
      <ellipse cx="320" cy="245" rx="86" ry="85" fill="none" stroke="#7a5710" strokeOpacity="0.45" />
      {/* basket under the stone */}
      <path d="M286 150 302 174H338L354 150 320 172Z" fill={paint.url("band")} stroke="#8a6419" />
      {stone.map(([points, fill]) => (
        <polygon key={points} points={points} fill={fill} stroke="#a57e2a" strokeWidth="0.9" strokeLinejoin="round" />
      ))}
      <polygon points="282,74 358,74 394,108 320,172 246,108" fill="none" stroke="#7a5710" strokeWidth="1.6" strokeLinejoin="round" />
      {/* two claws curling over the girdle and one in front of the point */}
      <g fill={paint.url("band")} stroke="#7a5710" strokeWidth="0.8" strokeLinejoin="round">
        <path d="M296 172C272 156 248 134 241 112C239 102 249 98 256 103C259 106 257 110 251 110C258 128 280 148 308 166Z" />
        <path d="M344 172C368 156 392 134 399 112C401 102 391 98 384 103C381 106 383 110 389 110C382 128 360 148 332 166Z" />
        <path d="M314 178 317 156Q320 150 323 156L326 178Z" />
      </g>
      {/* sparkle */}
      <g fill={c.white} stroke={c.gold} strokeWidth="0.8">
        <path d="M400 60q3 14 17 17-14 3-17 17-3-14-17-17 14-3 17-17Z" />
        <path d="M232 138q2 8 10 10-8 2-10 10-2-8-10-10 8-2 10-10Z" />
      </g>

      <Panel paint={paint} x={32} y={356} w={576} h={64} r={20} lift />
      <T x={54} y={384} size={17} weight={700}>
        Solitaire ring
      </T>
      <T x={54} y={404} size={12} fill={c.muted}>
        18k gold, made to order
      </T>
      {[
        [256, "#d9b75f"],
        [286, "#e9e7e2"],
        [316, "#dca58c"],
      ].map(([x, fill], i) => (
        <g key={x}>
          <circle cx={x as number} cy={388} r="10" fill={fill as string} />
          {i === 0 && <circle cx={x as number} cy={388} r="14" fill="none" stroke={c.gold} strokeWidth="1.5" />}
        </g>
      ))}
      <Chip x={346} y={374} w={74} label="Size 12" />
      <rect x="456" y="368" width="134" height="40" rx="20" fill={c.ink} />
      <T x={523} y={393} size={13} weight={700} fill={c.white} anchor="middle">
        Enquire
      </T>
    </>
  ),
};
