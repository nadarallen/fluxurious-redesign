import { c, Chip, Panel, T, type Scene } from "./kit";

const plan = [
  { time: "09:00", title: "Physics lab report", note: "Due today, 5 pm", tag: "Due" },
  { time: "11:30", title: "Mentor feedback", note: "On your essay draft", tag: "New" },
  { time: "15:00", title: "Maths problem set", note: "Module 3, vectors", tag: "Next" },
];

const courses = [
  { name: "Physics", done: 4 },
  { name: "Maths", done: 3 },
  { name: "English", done: 5 },
];

export const student: Scene = {
  back: (paint) => (
    <>
      <Panel paint={paint} x={22} y={40} w={490} h={362} r={20} />
      <path d="M74 40V402" stroke={c.line} />
      <rect x="35" y="60" width="26" height="26" rx="8" fill={c.ink} />
      <path d="M41 73l7-6 7 6-7 6Z" fill={c.light} />
      <g fill="none" stroke={c.muted} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="39" y="110" width="18" height="17" rx="3" />
        <path d="M39 116h18M44 107v5M52 107v5" />
        <path d="M39 150h7c2 0 2 2 2 2s0-2 2-2h7v15h-7c-2 0-2 2-2 2s0-2-2-2h-7ZM48 153v13" />
        <path d="M39 190h18v13h-10l-5 4v-4h-3Z" />
      </g>
      <T x={94} y={82} size={23} weight={700} brand>
        Today
      </T>
      <T x={94} y={103} size={13} fill={c.muted}>
        Thursday, your day plan
      </T>
      {plan.map((item, i) => {
        const y = 120 + i * 62;
        return (
          <g key={item.time}>
            <rect x={94} y={y} width={326} height={52} rx={12} fill={i === 0 ? c.tint : c.white} stroke={i === 0 ? c.gold : c.line} />
            <T x={108} y={y + 31} size={13} weight={700} fill={c.gold}>
              {item.time}
            </T>
            <T x={162} y={y + 23} size={14} weight={700}>
              {item.title}
            </T>
            <T x={162} y={y + 41} size={12} fill={c.muted}>
              {item.note}
            </T>
            <Chip x={362} y={y + 14} w={46} h={24} size={11} label={item.tag} />
          </g>
        );
      })}
      <T x={94} y={326} size={14} weight={700}>
        Course progress
      </T>
      {courses.map((course, i) => {
        const y = 341 + i * 20;
        return (
          <g key={course.name}>
            <T x={94} y={y + 9} size={12} fill={c.muted}>
              {course.name}
            </T>
            {[0, 1, 2, 3, 4, 5].map((module) => (
              <rect key={module} x={164 + module * 43} y={y + 1} width={39} height={8} rx={4} fill={module < course.done ? c.mid : c.tint} />
            ))}
          </g>
        );
      })}
    </>
  ),
  front: (paint) => (
    <>
      <rect x="438" y="50" width="178" height="368" rx="34" fill={c.white} stroke="#d8c48c" strokeWidth="1.5" filter={paint.url("lift")} />
      <rect x="445" y="57" width="164" height="354" rx="28" fill={c.paper} />
      <rect x="500" y="65" width="54" height="15" rx="7.5" fill={c.ink} />
      <T x={460} y={110} size={20} weight={700} brand>
        Today
      </T>
      <T x={460} y={128} size={11} fill={c.muted}>
        Thursday
      </T>
      {plan.map((item, i) => {
        const y = 142 + i * 62;
        return (
          <g key={item.time}>
            <rect x={455} y={y} width={144} height={54} rx={12} fill={c.white} stroke={i === 0 ? c.gold : c.line} />
            <T x={466} y={y + 22} size={11} weight={700} fill={c.gold}>
              {item.time}
            </T>
            <T x={466} y={y + 41} size={12} weight={700}>
              {item.title}
            </T>
          </g>
        );
      })}
      <rect x="455" y="338" width="144" height="40" rx="20" fill={paint.url("foil")} />
      <T x={527} y={363} size={13} weight={700} anchor="middle">
        Submit report
      </T>
      <rect x="496" y="396" width="62" height="4" rx="2" fill={c.ink} />
    </>
  ),
};
