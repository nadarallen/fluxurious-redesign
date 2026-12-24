import type { Project } from "@/data/projects";

function renderMockLayout(slug: string) {
  switch (slug) {
    case "bayside-sports":
      // Store grid
      return (
        <g>
          <rect x="20" y="42" width="120" height="12" rx="4" fill="#2d2d42" />
          <rect x="20" y="64" width="84" height="58" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="28" y="72" width="68" height="28" rx="4" fill="#7e22ce" opacity="0.55" />
          <rect x="28" y="106" width="46" height="8" rx="3" fill="#7c7a99" />
          <rect x="118" y="64" width="84" height="58" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="126" y="72" width="68" height="28" rx="4" fill="#a855f7" opacity="0.45" />
          <rect x="126" y="106" width="46" height="8" rx="3" fill="#7c7a99" />
          <rect x="216" y="64" width="84" height="58" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="224" y="72" width="68" height="28" rx="4" fill="#7e22ce" opacity="0.55" />
          <rect x="224" y="106" width="46" height="8" rx="3" fill="#7c7a99" />
          <rect x="20" y="132" width="84" height="48" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="118" y="132" width="84" height="48" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="216" y="132" width="84" height="48" rx="6" fill="#171726" stroke="#2d2d42" />
        </g>
      );
    case "gym-website":
      // Schedule table
      return (
        <g>
          <rect x="20" y="42" width="280" height="16" rx="4" fill="#2d2d42" />
          <rect x="20" y="66" width="280" height="24" rx="4" fill="#171726" stroke="#2d2d42" />
          <rect x="28" y="74" width="64" height="8" rx="3" fill="#d8b4fe" opacity="0.8" />
          <rect x="110" y="74" width="90" height="8" rx="3" fill="#7c7a99" />
          <rect x="240" y="72" width="52" height="12" rx="6" fill="#7e22ce" />
          <rect x="20" y="96" width="280" height="24" rx="4" fill="#171726" stroke="#2d2d42" />
          <rect x="28" y="104" width="64" height="8" rx="3" fill="#d8b4fe" opacity="0.8" />
          <rect x="110" y="104" width="100" height="8" rx="3" fill="#7c7a99" />
          <rect x="240" y="102" width="52" height="12" rx="6" fill="#2d2d42" />
          <rect x="20" y="126" width="280" height="24" rx="4" fill="#171726" stroke="#2d2d42" />
          <rect x="28" y="134" width="64" height="8" rx="3" fill="#d8b4fe" opacity="0.8" />
          <rect x="110" y="134" width="80" height="8" rx="3" fill="#7c7a99" />
          <rect x="240" y="132" width="52" height="12" rx="6" fill="#7e22ce" />
          <rect x="20" y="156" width="280" height="24" rx="4" fill="#171726" stroke="#2d2d42" />
        </g>
      );
    case "netwealth-india":
      // Line chart
      return (
        <g>
          <rect x="20" y="42" width="90" height="12" rx="4" fill="#d8b4fe" opacity="0.7" />
          <line x1="20" y1="80" x2="300" y2="80" stroke="#2d2d42" strokeWidth="1" />
          <line x1="20" y1="115" x2="300" y2="115" stroke="#2d2d42" strokeWidth="1" />
          <line x1="20" y1="150" x2="300" y2="150" stroke="#2d2d42" strokeWidth="1" />
          <polyline
            points="24,158 78,136 132,142 186,104 240,92 296,64"
            fill="none"
            stroke="#d8b4fe"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="186" cy="104" r="4" fill="#a855f7" />
          <circle cx="296" cy="64" r="4" fill="#d8b4fe" />
        </g>
      );
    case "aarohan":
      // Course list
      return (
        <g>
          <rect x="20" y="42" width="110" height="12" rx="4" fill="#2d2d42" />
          <rect x="20" y="64" width="280" height="32" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="30" y="72" width="16" height="16" rx="4" fill="#7e22ce" />
          <rect x="56" y="74" width="120" height="8" rx="3" fill="#d8b4fe" opacity="0.8" />
          <rect x="236" y="74" width="52" height="8" rx="3" fill="#7c7a99" />
          <rect x="20" y="104" width="280" height="32" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="30" y="112" width="16" height="16" rx="4" fill="#a855f7" opacity="0.6" />
          <rect x="56" y="114" width="140" height="8" rx="3" fill="#d8b4fe" opacity="0.8" />
          <rect x="236" y="114" width="52" height="8" rx="3" fill="#7c7a99" />
          <rect x="20" y="144" width="280" height="32" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="30" y="152" width="16" height="16" rx="4" fill="#7e22ce" />
          <rect x="56" y="154" width="104" height="8" rx="3" fill="#d8b4fe" opacity="0.8" />
        </g>
      );
    case "student-dashboard":
      // Dashboard
      return (
        <g>
          <rect x="20" y="42" width="56" height="138" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="28" y="54" width="40" height="8" rx="3" fill="#7e22ce" />
          <rect x="28" y="72" width="40" height="6" rx="3" fill="#2d2d42" />
          <rect x="28" y="86" width="40" height="6" rx="3" fill="#2d2d42" />
          <rect x="88" y="42" width="100" height="52" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="98" y="54" width="44" height="10" rx="3" fill="#d8b4fe" opacity="0.8" />
          <rect x="98" y="72" width="76" height="6" rx="3" fill="#7c7a99" />
          <rect x="200" y="42" width="100" height="52" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="210" y="54" width="44" height="10" rx="3" fill="#a855f7" opacity="0.8" />
          <rect x="210" y="72" width="76" height="6" rx="3" fill="#7c7a99" />
          <rect x="88" y="104" width="212" height="76" rx="6" fill="#171726" stroke="#2d2d42" />
          <rect x="102" y="144" width="22" height="24" rx="3" fill="#7e22ce" />
          <rect x="136" y="130" width="22" height="38" rx="3" fill="#a855f7" opacity="0.7" />
          <rect x="170" y="120" width="22" height="48" rx="3" fill="#d8b4fe" opacity="0.7" />
          <rect x="204" y="136" width="22" height="32" rx="3" fill="#7e22ce" />
        </g>
      );
    case "gamers-tech-republic":
      // Seat map
      return (
        <g>
          <rect x="60" y="44" width="200" height="10" rx="5" fill="#7e22ce" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => {
              const active = (row === 1 && (col === 2 || col === 3)) || (row === 2 && col === 4);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={44 + col * 40}
                  y={70 + row * 28}
                  width="26"
                  height="18"
                  rx="4"
                  fill={active ? "#a855f7" : "#171726"}
                  stroke={active ? "#d8b4fe" : "#2d2d42"}
                />
              );
            })
          )}
        </g>
      );
    case "emergentos":
      // Checklist
      return (
        <g>
          <rect x="20" y="42" width="140" height="12" rx="4" fill="#d8b4fe" opacity="0.7" />
          {[0, 1, 2, 3].map((idx) => (
            <g key={idx}>
              <rect
                x="20"
                y={68 + idx * 28}
                width="16"
                height="16"
                rx="4"
                fill={idx < 2 ? "#7e22ce" : "#171726"}
                stroke={idx < 2 ? "#d8b4fe" : "#7c7a99"}
              />
              <rect
                x="48"
                y={72 + idx * 28}
                width={180 - idx * 20}
                height="8"
                rx="3"
                fill={idx < 2 ? "#d8b4fe" : "#7c7a99"}
                opacity="0.8"
              />
            </g>
          ))}
        </g>
      );
    case "blingxbeyond":
    default:
      // Product showcase
      return (
        <g>
          <rect x="20" y="46" width="136" height="132" rx="8" fill="#171726" stroke="#2d2d42" />
          <circle cx="88" cy="112" r="36" fill="#7e22ce" opacity="0.55" />
          <circle cx="88" cy="112" r="18" fill="#d8b4fe" opacity="0.5" />
          <rect x="172" y="54" width="110" height="14" rx="4" fill="#d8b4fe" opacity="0.85" />
          <rect x="172" y="78" width="128" height="8" rx="3" fill="#7c7a99" />
          <rect x="172" y="94" width="96" height="8" rx="3" fill="#7c7a99" />
          <rect x="172" y="120" width="84" height="24" rx="6" fill="#7e22ce" />
        </g>
      );
  }
}

export function ProjectVisual({ project }: { project: Project }) {
  return (
    <div
      aria-hidden="true"
      className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-ink"
    >
      <svg
        viewBox="0 0 320 200"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="320" height="200" fill="#0a0a1b" />
        <rect width="320" height="28" fill="#171726" />
        <line x1="0" y1="28" x2="320" y2="28" stroke="#2d2d42" />
        <circle cx="16" cy="14" r="3.5" fill="#7c7a99" />
        <circle cx="28" cy="14" r="3.5" fill="#7c7a99" />
        <circle cx="40" cy="14" r="3.5" fill="#7c7a99" />
        <rect x="56" y="9" width="120" height="10" rx="5" fill="#2d2d42" />
        {renderMockLayout(project.slug)}
      </svg>
    </div>
  );
}
