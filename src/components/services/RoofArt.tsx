import { Icon } from "@/components/Icon";
import { services } from "@/data/site";

const ICONS = ["design", "frontend", "backend", "mobile", "cloud", "commerce", "assistant", "growth"] as const;

/** Eight services standing under one roof. Flat line work, no depth. */
export function RoofArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 420" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="roof-foil" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b98d35" />
          <stop offset="0.45" stopColor="#f4e6b8" />
          <stop offset="1" stopColor="#b98d35" />
        </linearGradient>
        <linearGradient id="roof-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f3ecd9" />
        </linearGradient>
      </defs>
      <path d="M62 152 240 48l178 104v226H62Z" fill="url(#roof-wall)" />
      <path d="M36 148 240 28l204 120" stroke="url(#roof-foil)" strokeWidth="10" strokeLinejoin="round" />
      <path d="M56 156 240 48l184 108" stroke="#c9a047" />
      <circle cx="240" cy="96" r="13" stroke="#8f7440" />
      <path d="M240 83v26M227 96h26" stroke="#8f7440" />
      <path d="M62 152v226M418 152v226" stroke="#8f7440" />
      <path d="M62 152h356" stroke="#e8e0cd" />
      <path d="M62 265h356" stroke="#e8e0cd" />
      <path d="M151 152v226M240 152v226M329 152v226" stroke="#e8e0cd" />
      {services.map((service, index) => {
        const x = 106.5 + (index % 4) * 89;
        const y = index < 4 ? 209 : 322;
        return (
          <g key={service.slug}>
            <circle cx={x} cy={y} r="31" fill="#ffffff" stroke="#c9a047" />
            <circle cx={x} cy={y} r="24" fill={index % 3 === 0 ? "#f3ecd9" : "#faf8f3"} />
            <Icon name={ICONS[index]} x={x - 14} y={y - 14} width="28" height="28" className="text-gold" />
          </g>
        );
      })}
      <rect x="24" y="378" width="432" height="12" rx="6" fill="url(#roof-foil)" />
      <path d="M48 402h384" stroke="#c9a047" strokeDasharray="2 8" />
    </svg>
  );
}
