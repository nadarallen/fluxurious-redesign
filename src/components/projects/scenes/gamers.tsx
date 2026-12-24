import { c, Panel, T, Tick, type Paint, type Scene } from "./kit";

type Seat = "free" | "booked" | "mine";

function Rig({ paint, x, y, seat, label }: { paint: Paint; x: number; y: number; seat: Seat; label: string }) {
  const booked = seat === "booked";
  const mine = seat === "mine";
  const desk = mine ? paint.url("foil") : booked ? "#e4dac0" : c.white;
  const edge = mine ? c.gold : booked ? "#e4dac0" : c.mid;
  const screen = booked ? "#a8996f" : c.ink;
  return (
    <g transform={`translate(${x + 3} ${y}) scale(0.9)`}>
      <rect width="64" height="40" rx="9" fill={desk} stroke={edge} strokeWidth="1.5" />
      <rect x="15" y="6" width="34" height="17" rx="3" fill={screen} />
      {!booked && <path d="M19 19 27 12l6 4 12-7" fill="none" stroke={c.mid} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
      <path d="M29 23h6l2 4H27Z" fill={screen} />
      <rect x="15" y="30" width="27" height="6" rx="1.5" fill="none" stroke={screen} strokeWidth="1.2" />
      <path d="M18 33h21" stroke={screen} strokeWidth="1.2" strokeDasharray="2 1.6" />
      <rect x="46" y="29" width="6" height="8" rx="3" fill="none" stroke={screen} strokeWidth="1.2" />
      {/* chair: arms, seat, back */}
      <g fill={mine ? c.gold : booked ? "#cfc19a" : c.mid}>
        <rect x="19" y="43" width="26" height="9" rx="4.5" />
        <rect x="14" y="43" width="4" height="10" rx="2" />
        <rect x="46" y="43" width="4" height="10" rx="2" />
        <rect x="22" y="53" width="20" height="4" rx="2" />
      </g>
      <T x={32} y={70} size={11} weight={700} fill={mine ? c.gold : c.muted} anchor="middle">
        {label}
      </T>
    </g>
  );
}

const rows: { name: string; y: number; seats: Seat[] }[] = [
  { name: "Pro rigs", y: 123, seats: ["booked", "free", "mine", "free"] },
  { name: "Standard", y: 217, seats: ["free", "booked", "booked", "free"] },
  { name: "Duo bay", y: 311, seats: ["booked", "free", "free", "booked"] },
];

const parts = [
  { kind: "Processor", value: "8-core CPU", icon: "M-7-7h14v14h-14ZM-3-3h6v6h-6ZM-10-3h3M-10 3h3M7-3h3M7 3h3M-3-10v3M3-10v3M-3 7v3M3 7v3" },
  { kind: "Graphics", value: "12 GB card", icon: "M-10-6H10V5H-10ZM-4-.5a3 3 0 1 0 .1 0M5-.5a3 3 0 1 0 .1 0M-7 5v3M-2 5v3" },
  { kind: "Memory", value: "32 GB DDR5", icon: "M-10-5H10V5H-10ZM-6-2v4M-2-2v4M2-2v4M6-2v4M-7 5v3M7 5v3" },
  { kind: "Cooling", value: "Liquid 240", icon: "M0-9a9 9 0 1 0 .1 0M0-2a2 2 0 1 0 .1 0M0-2C-1-7 4-8 6-5M2 1C7 2 6 7 3 8M-2 1C-5 5-9 2-8-2" },
];

export const gamers: Scene = {
  back: (paint) => (
    <>
      <Panel paint={paint} x={22} y={30} w={378} h={382} r={22} />
      <T x={44} y={68} size={22} weight={700} brand>
        Book a rig
      </T>
      <T x={44} y={90} size={13} fill={c.muted}>
        Tonight, 7 to 9 pm
      </T>
      {rows.map((row, r) => (
        <g key={row.name}>
          <T x={44} y={row.y - 10} size={12} weight={700}>
            {row.name}
          </T>
          {row.seats.map((seat, i) => (
            <Rig key={i} paint={paint} x={44 + i * 82} y={row.y} seat={seat} label={`${"ABC"[r]}${i + 1}`} />
          ))}
        </g>
      ))}
      <path d="M44 386H378" stroke={c.line} />
      <g>
        <rect x="44" y="393" width="13" height="10" rx="3" fill={c.white} stroke={c.mid} />
        <T x={63} y={402} size={11} fill={c.muted}>
          Free
        </T>
        <rect x="112" y="393" width="13" height="10" rx="3" fill="#e4dac0" />
        <T x={131} y={402} size={11} fill={c.muted}>
          Booked
        </T>
        <rect x="200" y="393" width="13" height="10" rx="3" fill={paint.url("foil")} />
        <T x={219} y={402} size={11} fill={c.muted}>
          Your seat
        </T>
      </g>
    </>
  ),
  front: (paint) => (
    <>
      <Panel paint={paint} x={396} y={56} w={220} h={350} r={20} lift />
      <T x={414} y={89} size={18} weight={700}>
        Build your PC
      </T>
      <T x={414} y={108} size={12} fill={c.muted}>
        Step 4 of 4
      </T>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={414 + i * 47} y={118} width={43} height={5} rx={2.5} fill={c.mid} />
      ))}
      {parts.map((part, i) => {
        const y = 134 + i * 50;
        return (
          <g key={part.kind}>
            <rect x={414} y={y} width={184} height={43} rx={11} fill={c.white} stroke={c.line} />
            <rect x={421} y={y + 6} width={31} height={31} rx={8} fill={c.paper} />
            <path d={part.icon} transform={`translate(436.5 ${y + 21.5})`} fill="none" stroke={c.gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <T x={462} y={y + 18} size={11} fill={c.muted}>
              {part.kind}
            </T>
            <T x={462} y={y + 34} size={13} weight={700}>
              {part.value}
            </T>
            <Tick x={583} y={y + 22} />
          </g>
        );
      })}
      <Tick x={422} y={347} />
      <T x={434} y={351} size={12} weight={600} fill={c.gold}>
        All parts fit together
      </T>
      <rect x="414" y="362" width="184" height="32" rx="16" fill={c.ink} />
      <T x={506} y={383} size={13} weight={700} fill={c.white} anchor="middle">
        Reserve seat A3
      </T>
    </>
  ),
};
