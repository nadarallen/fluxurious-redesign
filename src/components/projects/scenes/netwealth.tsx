import { c, Chip, Panel, T, type Scene } from "./kit";

const curve = "M70 234C112 231 154 223 195.5 214S280 204 321 191S405 176 446.5 160S532 136 572 118";

export const netwealth: Scene = {
  back: (paint) => (
    <>
      <Panel paint={paint} x={22} y={26} w={596} h={296} r={22} />
      <T x={46} y={66} size={22} weight={700} brand>
        Goal projection
      </T>
      <path d="M46 88h22" stroke={c.gold} strokeWidth="3" strokeLinecap="round" />
      <T x={76} y={92} size={12} fill={c.muted}>
        Projected value
      </T>
      <path d="M190 88h22" stroke={c.mid} strokeWidth="2" strokeDasharray="4 4" />
      <T x={220} y={92} size={12} fill={c.muted}>
        Amount invested
      </T>
      <Chip x={424} y={47} w={52} label="1Y" size={12} />
      <Chip x={482} y={47} w={52} label="5Y" size={12} />
      <Chip x={540} y={47} w={56} label="10Y" size={12} fill={c.ink} stroke={c.ink} color={c.white} />
      <g stroke={c.line}>
        <path d="M70 118H596M70 160H596M70 202H596M70 244H596" />
      </g>
      <path d={`${curve}V244H70Z`} fill={paint.url("fade")} />
      <path d="M70 237 572 190" fill="none" stroke={c.mid} strokeWidth="2" strokeDasharray="6 6" />
      <path d={curve} fill="none" stroke={c.gold} strokeWidth="3.5" strokeLinecap="round" />
      {[
        [195.5, 214],
        [321, 191],
        [446.5, 160],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4.5" fill={c.white} stroke={c.gold} strokeWidth="2.5" />
      ))}
      <path d="M572 118V244" stroke={c.gold} strokeDasharray="2 5" />
      {["Today", "Year 3", "Year 5", "Year 8", "Year 10"].map((label, i) => (
        <T key={label} x={70 + i * 125.5} y={266} size={12} fill={c.muted} anchor={i === 0 ? "start" : i === 4 ? "end" : "middle"}>
          {label}
        </T>
      ))}
    </>
  ),
  front: (paint) => (
    <>
      <path d="M530 116 572 118" stroke={c.gold} strokeWidth="1.5" />
      <circle cx="572" cy="118" r="11" fill={c.white} filter={paint.url("pop")} />
      <circle cx="572" cy="118" r="6" fill={c.gold} />
      <rect x="408" y="99" width="132" height="34" rx="17" fill={paint.url("foil")} filter={paint.url("pop")} />
      <T x={474} y={121} size={13} weight={700} anchor="middle">
        Home deposit
      </T>

      <Panel paint={paint} x={36} y={286} w={250} h={132} r={18} lift />
      <T x={56} y={316} size={16} weight={700}>
        Plan summary
      </T>
      {[
        ["Goal", "Home deposit"],
        ["Horizon", "10 years"],
        ["Risk profile", "Balanced"],
      ].map(([term, value], i) => (
        <g key={term}>
          <path d={`M56 ${327 + i * 27}H266`} stroke={c.line} />
          <T x={56} y={345 + i * 27} size={12} fill={c.muted}>
            {term}
          </T>
          <T x={266} y={345 + i * 27} size={12} weight={700} anchor="end">
            {value}
          </T>
        </g>
      ))}

      <Panel paint={paint} x={298} y={286} w={308} h={132} r={18} lift />
      {[
        ["Monthly SIP", "₹15,000", 0.56],
        ["Years invested", "10", 0.66],
      ].map(([term, value, at], i) => {
        const y = 318 + i * 52;
        const knob = 318 + 268 * (at as number);
        return (
          <g key={term}>
            <T x={318} y={y} size={13} weight={600}>
              {term}
            </T>
            <T x={586} y={y} size={15} weight={700} fill={c.gold} anchor="end">
              {value}
            </T>
            <rect x="318" y={y + 15} width="268" height="6" rx="3" fill={c.tint} />
            <rect x="318" y={y + 15} width={knob - 318} height="6" rx="3" fill={c.mid} />
            <circle cx={knob} cy={y + 18} r="10" fill={c.white} stroke={c.gold} strokeWidth="3" />
          </g>
        );
      })}
    </>
  ),
};
