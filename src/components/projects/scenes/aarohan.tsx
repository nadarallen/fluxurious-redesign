import { c, Chip, Panel, T, Tick, type Scene } from "./kit";

const modules = [
  { name: "Foundations", state: "Completed" },
  { name: "Reading lab", state: "Completed" },
  { name: "Studio work", state: "In progress" },
  { name: "Showcase", state: "Opens in May" },
];

const stepX = (i: number) => 30 + i * 147;
const stepY = (i: number) => 312 - i * 52;

export const aarohan: Scene = {
  back: (paint) => (
    <>
      <T x={34} y={58} size={24} weight={700} brand>
        Your learning path
      </T>
      <T x={34} y={82} size={14} fill={c.muted}>
        Four modules, one mentor
      </T>
      <Chip x={470} y={40} w={136} h={32} label="Admissions open" stroke={c.gold} color={c.gold} />
      <path d="M26 420H614" stroke={c.mid} />
      {modules.map((module, i) => {
        const x = stepX(i);
        const y = stepY(i);
        const current = i === 2;
        const later = i === 3;
        return (
          <g key={module.name}>
            {/* side face, then the front of the step, then the tread */}
            <path d={`M${x + 130} ${y}l10 -8V412l-10 8Z`} fill={later ? c.paper : "#e6d7ac"} />
            <rect x={x} y={y} width={130} height={420 - y} fill={current ? c.tint : c.white} stroke={c.line} filter={paint.url("shadow")} />
            <path d={`M${x} ${y}l10 -8H${x + 140}l-10 8Z`} fill={current ? c.mid : later ? c.tint : "#d9bd70"} />
            <T x={x + 14} y={y + 30} size={12} fill={c.muted}>
              {`Module ${i + 1}`}
            </T>
            <T x={x + 14} y={y + 52} size={16} weight={700}>
              {module.name}
            </T>
            <T x={x + 14} y={y + 74} size={12} weight={600} fill={later ? c.muted : c.gold}>
              {module.state}
            </T>
            {Array.from({ length: Math.max(0, Math.floor((420 - y - 92) / 26)) }, (_, lesson) => (
              <g key={lesson}>
                <circle
                  cx={x + 19}
                  cy={y + 98 + lesson * 26}
                  r="5"
                  fill={i < 2 || (current && lesson < 2) ? c.mid : "none"}
                  stroke={c.mid}
                  strokeWidth="1.5"
                />
                <rect x={x + 32} y={y + 95 + lesson * 26} width={[76, 58, 68, 48][(lesson + i) % 4]} height="6" rx="3" fill={current ? "#e2d3a6" : c.tint} />
              </g>
            ))}
          </g>
        );
      })}
      <path
        d={`M${stepX(0) + 70} ${stepY(0) - 32}L${stepX(1) + 70} ${stepY(1) - 32}L${stepX(2) + 70} ${stepY(2) - 32}`}
        fill="none"
        stroke={c.gold}
        strokeWidth="2.5"
      />
      <path
        d={`M${stepX(2) + 70} ${stepY(2) - 32}L${stepX(3) + 70} ${stepY(3) - 32}`}
        fill="none"
        stroke={c.mid}
        strokeWidth="2.5"
        strokeDasharray="4 7"
      />
      {[0, 1].map((i) => (
        <g key={i}>
          <circle cx={stepX(i) + 70} cy={stepY(i) - 32} r="14" fill={c.gold} />
          <Tick x={stepX(i) + 70} y={stepY(i) - 32} color={c.white} />
        </g>
      ))}
      <circle cx={stepX(3) + 70} cy={stepY(3) - 32} r="13" fill={c.white} stroke={c.mid} strokeWidth="2" />
    </>
  ),
  front: (paint) => {
    const flagX = stepX(2) + 70;
    const flagY = stepY(2) - 32;
    return (
      <>
        <circle cx={flagX} cy={flagY} r="28" fill={c.light} opacity="0.65" />
        <circle cx={flagX} cy={flagY} r="18" fill={paint.url("foil")} filter={paint.url("pop")} />
        <circle cx={flagX} cy={flagY} r="6" fill={c.ink} />

        <Panel paint={paint} x={34} y={96} w={224} h={108} r={18} lift />
        <circle cx="68" cy="130" r="20" fill={c.tint} />
        <circle cx="68" cy="125" r="7" fill={c.gold} />
        <path d="M55 145c1-9 7-11 13-11s12 2 13 11c-7 6-19 6-26 0Z" fill={c.gold} />
        <T x={100} y={127} size={15} weight={700}>
          Your mentor
        </T>
        <T x={100} y={146} size={12} fill={c.muted}>
          Thursdays, 4 pm
        </T>
        <rect x="52" y="162" width="188" height="28" rx="14" fill={c.paper} stroke={c.line} />
        <T x={146} y={181} size={12} weight={600} anchor="middle">
          Ask a question
        </T>
      </>
    );
  },
};
