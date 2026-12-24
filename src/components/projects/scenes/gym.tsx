import { c, Panel, T, type Scene } from "./kit";

const days = ["Mon", "Tue", "Wed", "Thu"];
const times = ["07:00", "09:30", "18:00", "19:30"];
type Slot = [name: string, spots: string] | null;
const week: Slot[][] = [
  [["Yoga", "6 spots"], ["Spin", "2 spots"], ["Yoga", "8 spots"], ["HIIT", "5 spots"]],
  [["Core", "9 spots"], null, ["Mobility", "7 spots"], null],
  [["HIIT", "Full"], ["Box", "3 spots"], ["Spin", "1 spot"], ["Lift", "4 spots"]],
  [["Lift", "4 spots"], ["Yoga", "10 spots"], null, ["Strength", "Booked"]],
];

export const gym: Scene = {
  back: (paint) => (
    <>
      <Panel paint={paint} x={22} y={30} w={416} h={382} r={22} />
      <T x={44} y={72} size={22} weight={700} brand>
        Class timetable
      </T>
      <T x={44} y={95} size={13} fill={c.muted}>
        This week, main studio
      </T>
      {days.map((day, col) => (
        <T key={day} x={130 + col * 78} y={128} size={13} weight={700} anchor="middle">
          {day}
        </T>
      ))}
      <path d="M44 140H416" stroke={c.line} />
      {times.map((time, row) => (
        <g key={time}>
          <T x={44} y={179 + row * 59} size={12} weight={600} fill={c.muted}>
            {time}
          </T>
          {week[row].map((slot, col) => {
            const x = 94 + col * 78;
            const y = 148 + row * 59;
            if (!slot) {
              return (
                <rect key={col} x={x} y={y} width={72} height={52} rx={10} fill="none" stroke={c.line} strokeDasharray="3 5" />
              );
            }
            const [name, spots] = slot;
            const booked = spots === "Booked";
            const full = spots === "Full";
            return (
              <g key={col}>
                <rect
                  x={x}
                  y={y}
                  width={72}
                  height={52}
                  rx={10}
                  fill={booked ? c.tint : full ? c.white : c.paper}
                  stroke={booked ? c.gold : c.line}
                />
                {!full && !booked && <rect x={x + 9} y={y + 7} width={16} height={3} rx={1.5} fill={c.mid} />}
                <T x={x + 9} y={y + 26} size={13} weight={700} fill={full ? c.muted : c.ink}>
                  {name}
                </T>
                <T x={x + 9} y={y + 42} size={11} weight={600} fill={full ? c.muted : c.gold}>
                  {spots}
                </T>
              </g>
            );
          })}
        </g>
      ))}
      <T x={44} y={401} size={12} fill={c.muted}>
        Tap a class to hold your spot
      </T>
    </>
  ),
  front: (paint) => (
    <>
      <g transform="rotate(5 510 126)">
        <rect x="404" y="58" width="212" height="136" rx="18" fill={paint.url("foil")} filter={paint.url("lift")} />
        <clipPath id={paint.id("pass")}>
          <rect x="404" y="58" width="212" height="136" rx="18" />
        </clipPath>
        <g clipPath={paint.url("pass")} fill="none" stroke={c.white} strokeOpacity="0.6" strokeWidth="1.5">
          <circle cx="596" cy="186" r="30" />
          <circle cx="596" cy="186" r="48" />
          <circle cx="596" cy="186" r="66" />
        </g>
        <T x={422} y={90} size={17} weight={700} brand>
          Studio pass
        </T>
        <g fill={c.ink}>
          <rect x="566" y="83" width="34" height="4" rx="2" />
          <rect x="570" y="75" width="6" height="20" rx="2" />
          <rect x="590" y="75" width="6" height="20" rx="2" />
          <rect x="563" y="79" width="5" height="12" rx="2" />
          <rect x="598" y="79" width="5" height="12" rx="2" />
        </g>
        <T x={422} y={150} size={21} weight={700}>
          Annual
        </T>
        <T x={422} y={173} size={12} weight={600}>
          All classes and open gym
        </T>
      </g>
      <Panel paint={paint} x={426} y={222} w={190} h={172} r={18} lift />
      <T x={444} y={253} size={17} weight={700}>
        Trial pass
      </T>
      <T x={444} y={275} size={12} fill={c.muted}>
        Thursday, 19:30
      </T>
      <T x={444} y={293} size={12} fill={c.muted}>
        Strength with a coach
      </T>
      <path d="M444 308H598" stroke={c.line} />
      <T x={444} y={329} size={12} weight={600}>
        First visit
      </T>
      <T x={598} y={329} size={12} weight={700} fill={c.gold} anchor="end">
        Free
      </T>
      <rect x="444" y="342" width="154" height="38" rx="19" fill={c.ink} />
      <T x={521} y={366} size={13} weight={700} fill={c.white} anchor="middle">
        Book a trial
      </T>
    </>
  ),
};
