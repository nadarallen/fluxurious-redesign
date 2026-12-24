import type { ReactNode } from "react";

/* One flat line drawing per service, all on the same 320 by 240 board. */

const LINE = "#8f7440";
const SOFT = "#e8e0cd";
const MID = "#c9a047";
const FILL = "#f4e6b8";
const DEEP = "#7a5710";
const INK = "#17130b";

function Window({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#ffffff" stroke={LINE} />
      <path d={`M${x} ${y + 22}h${w}`} stroke={SOFT} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 14 + i * 10} cy={y + 11} r="3" fill={i === 0 ? MID : FILL} />
      ))}
      {children}
    </g>
  );
}

const scenes: Record<string, ReactNode> = {
  "ui-ux-design": (
    <>
      <Window x={28} y={30} w={210} h={170}>
        <rect x="44" y="68" width="112" height="56" rx="6" fill="none" stroke={LINE} />
        <path d="m44 68 112 56M156 68 44 124" stroke={MID} />
        <path d="M44 140h90M44 152h112M44 164h64" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
        <rect x="170" y="68" width="52" height="114" rx="6" fill={FILL} />
        <rect x="44" y="176" width="46" height="12" rx="6" fill={MID} />
      </Window>
      <path d="M166 214C190 150 250 220 292 110" fill="none" stroke={DEEP} strokeWidth="1.6" />
      <path d="M150 214h32M276 110h32" stroke={LINE} />
      {[[166, 214], [292, 110]].map(([x, y]) => (
        <rect key={x} x={x - 5} y={y - 5} width="10" height="10" fill="#ffffff" stroke={DEEP} strokeWidth="1.6" />
      ))}
      <circle cx="270" cy="46" r="16" fill={DEEP} />
      <circle cx="270" cy="80" r="16" fill={MID} />
      <circle cx="292" cy="63" r="16" fill={FILL} stroke={MID} />
      <path d="m222 126 30 14-13 4-6 13Z" fill={INK} />
    </>
  ),
  "frontend-development": (
    <>
      <Window x={24} y={36} w={226} h={164}>
        <path d="M40 76h88M40 90h64" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M40 108h96M40 118h80" stroke={LINE} strokeWidth="2" strokeLinecap="round" />
        <rect x="40" y="130" width="52" height="18" rx="9" fill={MID} />
        <rect x="156" y="70" width="78" height="78" rx="10" fill={FILL} />
        <path d="m156 134 26-26 18 18 16-16 18 18" fill="none" stroke={DEEP} />
        {[40, 108, 176].map((x) => (
          <rect key={x} x={x} y="162" width="58" height="26" rx="6" fill="none" stroke={SOFT} />
        ))}
      </Window>
      <rect x="196" y="140" width="102" height="72" rx="10" fill={INK} />
      <path d="m222 162-12 14 12 14M272 162l12 14-12 14M254 158l-14 36" fill="none" stroke="#e3c676" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  "backend-and-database": (
    <>
      <path d="M118 120h40v-56h30M158 120h30M158 120v58h30" fill="none" stroke={MID} strokeDasharray="4 4" />
      {[150, 118, 86].map((y, i) => (
        <g key={y}>
          <path d={`M34 ${y - 22}v26c0 8 19 15 42 15s42-7 42-15v-26`} fill={i === 1 ? FILL : "#ffffff"} stroke={LINE} />
          <ellipse cx="76" cy={y - 22} rx="42" ry="15" fill="#ffffff" stroke={LINE} />
        </g>
      ))}
      {[36, 96, 156].map((y, i) => (
        <g key={y}>
          <rect x="188" y={y} width="104" height="48" rx="8" fill="#ffffff" stroke={LINE} />
          <path d={`M188 ${y + 16}h104`} stroke={SOFT} />
          <rect x="198" y={y + 5} width={44 - i * 6} height="6" rx="3" fill={DEEP} />
          <path d={`M198 ${y + 27}h58M198 ${y + 37}h40`} stroke={LINE} strokeWidth="2" strokeLinecap="round" />
          <circle cx="278" cy={y + 32} r="4" fill={MID} />
        </g>
      ))}
      <circle cx="158" cy="120" r="7" fill={DEEP} />
    </>
  ),
  "mobile-apps": (
    <>
      <rect x="66" y="34" width="96" height="184" rx="20" fill="#ffffff" stroke={LINE} />
      <rect x="98" y="42" width="32" height="8" rx="4" fill={INK} />
      <rect x="78" y="62" width="72" height="52" rx="10" fill={FILL} />
      <path d="M86 98c10-22 22 6 32-12s16-6 24-18" fill="none" stroke={DEEP} strokeWidth="2" />
      {[128, 150, 172].map((y) => (
        <g key={y}>
          <circle cx="87" cy={y} r="7" fill="none" stroke={MID} />
          <path d={`M102 ${y - 3}h44M102 ${y + 5}h28`} stroke={LINE} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <rect x="92" y="196" width="44" height="6" rx="3" fill={INK} />
      <rect x="172" y="18" width="96" height="184" rx="20" fill={INK} />
      <rect x="178" y="24" width="84" height="172" rx="15" fill="#faf8f3" />
      <circle cx="220" cy="86" r="28" fill="none" stroke={SOFT} strokeWidth="8" />
      <path d="M220 58a28 28 0 1 1-28 28" fill="none" stroke={MID} strokeWidth="8" strokeLinecap="round" />
      <path d="M194 132h52M202 144h36" stroke={LINE} strokeWidth="2" strokeLinecap="round" />
      <rect x="192" y="166" width="56" height="18" rx="9" fill={MID} />
      <rect x="236" y="122" width="72" height="30" rx="9" fill="#ffffff" stroke={LINE} />
      <circle cx="251" cy="137" r="6" fill={DEEP} />
      <path d="M263 133h34M263 142h22" stroke={LINE} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  "full-stack-and-cloud": (
    <>
      <path d="M112 108h98a34 34 0 0 0 4-68 52 52 0 0 0-98-6 37 37 0 0 0-4 74Z" fill="#ffffff" stroke={LINE} />
      <path d="M160 94V58m-14 14 14-14 14 14" fill="none" stroke={DEEP} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M160 108v28M58 162v-26h204v26M160 136v26" fill="none" stroke={MID} />
      {[24, 126, 228].map((x, i) => (
        <g key={x}>
          <rect x={x} y="162" width="68" height="52" rx="10" fill={i === 1 ? FILL : "#ffffff"} stroke={LINE} />
          <path d={`M${x + 14} 178h40M${x + 14} 188h28`} stroke={LINE} strokeWidth="2" strokeLinecap="round" />
          <circle cx={x + 54} cy="201" r="7" fill={MID} />
          <path d={`m${x + 51} 201 2 2 4-4`} fill="none" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      ))}
    </>
  ),
  "e-commerce-and-payments": (
    <>
      <Window x={24} y={28} w={178} h={176}>
        {[0, 1, 2, 3].map((i) => {
          const x = 38 + (i % 2) * 78;
          const y = 62 + Math.floor(i / 2) * 70;
          return (
            <g key={i}>
              <rect x={x} y={y} width="72" height="44" rx="6" fill={i === 0 ? FILL : "#faf8f3"} />
              <path d={`M${x + 26} ${y + 18}h20l-2 18h-16Zm6 0v-3a4 4 0 0 1 8 0v3`} fill="none" stroke={DEEP} />
              <path d={`M${x} ${y + 54}h42M${x + 56} ${y + 54}h16`} stroke={LINE} strokeWidth="3" strokeLinecap="round" />
            </g>
          );
        })}
      </Window>
      <g transform="rotate(-8 232 110)">
        <rect x="170" y="70" width="128" height="80" rx="12" fill={INK} />
        <rect x="184" y="92" width="22" height="16" rx="4" fill="#e3c676" />
        <path d="M184 126h74" stroke="#f4e6b8" strokeWidth="5" strokeDasharray="14 6" />
        <path d="M184 140h36" stroke={MID} strokeWidth="3" />
      </g>
      <circle cx="262" cy="182" r="30" fill="#ffffff" stroke={MID} />
      <circle cx="262" cy="182" r="21" fill={FILL} />
      <path d="m252 182 7 7 13-14" fill="none" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  "ai-agents-and-chatbots": (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${24 + i * 8} ${46 + i * 12})`}>
          <path d="M0 0h54l18 18v96H0Z" fill="#ffffff" stroke={LINE} />
          <path d="M54 0v18h18" fill="none" stroke={LINE} />
          <path d="M12 34h46M12 48h46M12 62h30" stroke={i === 2 ? DEEP : SOFT} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <path d="M116 134c22 0 20-52 40-60" fill="none" stroke={MID} strokeDasharray="4 4" />
      <path d="M160 40h126a12 12 0 0 1 12 12v30a12 12 0 0 1-12 12h-104l-22 16V52a12 12 0 0 1 0-12Z" fill="#ffffff" stroke={LINE} />
      <path d="M176 60h104M176 74h70" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
      <path d="M146 130h122a12 12 0 0 1 12 12v62l-22-16H146a12 12 0 0 1-12-12v-34a12 12 0 0 1 12-12Z" fill={FILL} />
      <path d="M150 150h110M150 166h80" stroke={DEEP} strokeWidth="3" strokeLinecap="round" />
      <path d="m292 108 5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill={MID} />
    </>
  ),
  "seo-and-growth": (
    <>
      <rect x="30" y="28" width="236" height="34" rx="17" fill="#ffffff" stroke={LINE} />
      <circle cx="50" cy="44" r="7" fill="none" stroke={DEEP} strokeWidth="2" />
      <path d="m55 49 6 6" stroke={DEEP} strokeWidth="2" strokeLinecap="round" />
      <path d="M72 45h108" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
      {[78, 112].map((y, i) => (
        <g key={y}>
          <rect x="30" y={y} width="140" height="26" rx="6" fill={i === 0 ? FILL : "#ffffff"} stroke={i === 0 ? MID : SOFT} />
          <path d={`M42 ${y + 9}h70M42 ${y + 18}h108`} stroke={LINE} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <path d="M36 212h252M36 212v-60" stroke={LINE} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={54 + i * 38} y={200 - i * i * 3 - i * 7} width="20" height={12 + i * i * 3 + i * 7} rx="4" fill={i > 3 ? MID : FILL} />
      ))}
      <path d="M64 180c60-6 120-20 214-106" fill="none" stroke={DEEP} strokeWidth="2.5" strokeLinecap="round" />
      <path d="m262 74 18-2-2 18" fill="none" stroke={DEEP} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export function ServiceScene({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
      {scenes[slug]}
    </svg>
  );
}
