import { c, Chip, Panel, T, Tick, type Scene } from "./kit";

const columns = [
  { name: "Intake", cards: [["Iyer family", "New lead"], ["Kapoor Co.", "Call set"]] },
  { name: "Documents", cards: [["S. Banerjee", "Awaiting ID"], ["Rao household", "3 of 4 files"]] },
  { name: "Review", cards: [["Nair Trust", "Risk check"], ["A. Thomas", "Annual"]] },
  { name: "Active", cards: [["Das family", "On track"], ["V. Menon", "On track"]] },
];

const colX = (i: number) => 42 + i * 141;

export const emergent: Scene = {
  back: (paint) => (
    <>
      <Panel paint={paint} x={22} y={26} w={596} h={338} r={22} />
      <T x={42} y={66} size={22} weight={700} brand>
        Client pipeline
      </T>
      <Chip x={420} y={45} w={86} label="Advisor" fill={c.ink} stroke={c.ink} color={c.white} size={12} />
      <Chip x={512} y={45} w={86} label="Operations" size={12} />
      {columns.map((column, i) => (
        <g key={column.name}>
          <rect x={colX(i)} y={90} width={133} height={174} rx={12} fill={c.paper} />
          <T x={colX(i) + 10} y={112} size={13} weight={700}>
            {column.name}
          </T>
          <T x={colX(i) + 122} y={112} size={12} fill={c.muted} anchor="end">
            {[5, 4, 2, 9][i]}
          </T>
          {column.cards.map(([name, note], j) => {
            const y = 124 + j * 70;
            return (
              <g key={name}>
                <rect x={colX(i) + 7} y={y} width={119} height={60} rx={10} fill={c.white} stroke={c.line} />
                <T x={colX(i) + 17} y={y + 24} size={13} weight={700}>
                  {name}
                </T>
                <circle cx={colX(i) + 20} cy={y + 43} r="3.5" fill={i === 3 ? c.gold : c.mid} />
                <T x={colX(i) + 28} y={y + 47} size={11} fill={c.muted}>
                  {note}
                </T>
              </g>
            );
          })}
        </g>
      ))}
    </>
  ),
  front: (paint) => (
    <>
      {/* the picked-up card, sitting exactly over its twin on the board */}
      <rect x={colX(1) + 3} y={190} width={127} height={66} rx={12} fill={paint.url("foil")} filter={paint.url("pop")} />
      <T x={colX(1) + 17} y={218} size={13} weight={700}>
        Rao household
      </T>
      <T x={colX(1) + 17} y={241} size={11} weight={600}>
        3 of 4 files
      </T>

      <Panel paint={paint} x={40} y={270} w={560} h={148} r={20} lift />
      <T x={60} y={304} size={17} weight={700}>
        Rao household
      </T>
      <T x={60} y={324} size={12} fill={c.muted}>
        Linked records
      </T>
      <T x={580} y={304} size={12} fill={c.muted} anchor="end">
        Every change is logged
      </T>
      {/* one client, three records hanging from it */}
      <path d="M249 256V330M144 340v-4q0-6 6-6h340q6 0 6 6v4M320 330v10" fill="none" stroke={c.gold} strokeWidth="1.8" />
      <circle cx="249" cy="256" r="5" fill={c.white} stroke={c.gold} strokeWidth="2.5" />
      <circle cx="249" cy="330" r="4" fill={c.gold} />
      {[
        { x: 60, title: "KYC documents", note: "3 of 4 received" },
        { x: 236, title: "Risk profile", note: "Signed by client" },
        { x: 412, title: "Annual review", note: "Booked for June" },
      ].map((record, i) => (
        <g key={record.title}>
          <rect x={record.x} y={340} width={168} height={60} rx={12} fill={c.paper} stroke={c.line} />
          <circle cx={record.x + 22} cy={370} r="11" fill={i === 1 ? c.gold : c.white} stroke={c.gold} strokeWidth="1.8" />
          {i === 1 && <Tick x={record.x + 22} y={370} color={c.white} scale={0.85} />}
          {i === 0 && <path d={`M${record.x + 22} 359a11 11 0 1 1-11 11h11Z`} fill={c.mid} />}
          {i === 2 && <path d={`M${record.x + 22} 364v6h5`} fill="none" stroke={c.gold} strokeWidth="1.8" strokeLinecap="round" />}
          <T x={record.x + 42} y={365} size={13} weight={700}>
            {record.title}
          </T>
          <T x={record.x + 42} y={384} size={11} fill={c.muted}>
            {record.note}
          </T>
        </g>
      ))}
    </>
  ),
};
