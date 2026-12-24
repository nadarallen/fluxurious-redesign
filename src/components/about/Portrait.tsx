import type { PortraitKind } from "@/data/about";

/* Abstract busts in gold, one motif per role. */

const ARCH = "M20 300V128a100 100 0 0 1 200 0v172Z";

function Backdrop({ kind }: { kind: PortraitKind }) {
  if (kind === "lead") {
    return (
      <g stroke="#c9a047">
        <circle cx="120" cy="134" r="66" strokeWidth="1.2" />
        <circle cx="120" cy="134" r="80" strokeDasharray="2 7" />
        <circle cx="120" cy="134" r="94" strokeWidth="0.7" />
        <circle cx="200" cy="134" r="5" fill="#b98d35" stroke="none" />
        <circle cx="63.4" cy="77.4" r="3" fill="#b98d35" stroke="none" />
      </g>
    );
  }
  if (kind === "designer") {
    return (
      <g>
        <path d="M34 196C40 40 196 40 206 168" stroke="#b98d35" strokeWidth="1.4" />
        <path d="M58 70 168 56" stroke="#8f7440" strokeWidth="0.8" />
        <circle cx="58" cy="70" r="4" fill="#ffffff" stroke="#8f7440" />
        <circle cx="168" cy="56" r="4" fill="#ffffff" stroke="#8f7440" />
        <rect x="108" y="58" width="10" height="10" fill="#ffffff" stroke="#7a5710" transform="rotate(-7 113 63)" />
        <circle cx="44" cy="232" r="10" fill="#7a5710" />
        <circle cx="44" cy="208" r="10" fill="#c9a047" />
        <circle cx="44" cy="184" r="10" fill="#f4e6b8" stroke="#c9a047" />
      </g>
    );
  }
  if (kind === "engineer") {
    return (
      <g>
        {Array.from({ length: 8 }, (_, row) =>
          Array.from({ length: 9 }, (_, col) => (
            <circle key={`${row}-${col}`} cx={40 + col * 20} cy={72 + row * 20} r="1.3" fill="#b98d35" />
          )),
        )}
        <path d="m52 112-18 22 18 22M188 112l18 22-18 22" stroke="#7a5710" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }
  return (
    <g stroke="#c9a047">
      {[46, 64, 82].map((r) => (
        <circle key={r} cx="120" cy="134" r={r} strokeWidth="0.9" />
      ))}
      <path d="M120 40v30M120 198v24M26 134h30M184 134h30" strokeWidth="1.2" />
    </g>
  );
}

export function Portrait({ kind, className = "" }: { kind: PortraitKind; className?: string }) {
  const id = (name: string) => `portrait-${kind}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;

  return (
    <svg viewBox="0 0 240 300" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdfbf5" />
          <stop offset="1" stopColor="#f0e6cb" />
        </linearGradient>
        <linearGradient id={id("body")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={kind === "designer" ? "#f4e6b8" : kind === "quality" ? "#e3c676" : "#d9b75f"} />
          <stop offset="1" stopColor={kind === "engineer" ? "#8a6618" : "#b98d35"} />
        </linearGradient>
        <linearGradient id={id("skin")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff6da" />
          <stop offset="1" stopColor="#dcbc66" />
        </linearGradient>
        <clipPath id={id("arch")}>
          <path d={ARCH} />
        </clipPath>
      </defs>
      <path d={ARCH} fill={url("sky")} />
      <g clipPath={url("arch")}>
        <Backdrop kind={kind} />

        {kind === "designer" && (
          <path d="M70 198c-6-10-8-30-8-58a58 58 0 0 1 116 0c0 28-2 48-8 58Z" fill="#7a5710" />
        )}

        {/* shoulders, lit from the left */}
        <path d="M38 300c0-62 34-92 82-92s82 30 82 92Z" fill={url("body")} />
        <path d="M120 208c48 0 82 30 82 92h-82Z" fill="#7a5710" opacity="0.28" />
        {kind === "lead" && (
          <>
            <path d="m94 213 26 50 26-50-26 10Z" fill="#ffffff" />
            <path d="M120 263v37" stroke="#fff6da" strokeWidth="1.2" />
            <path d="m146 262 14 7-14 7-14-7ZM132 275l14 7 14-7" stroke="#fff6da" strokeWidth="1.4" />
          </>
        )}
        {kind === "designer" && (
          <>
            <path d="M92 214c6 22 50 22 56 0" stroke="#7a5710" strokeWidth="1.6" />
            <circle cx="120" cy="237" r="6" fill="#7a5710" />
          </>
        )}
        {kind === "engineer" && (
          <>
            <path d="M96 213c2 30 46 30 48 0" fill="#f4e6b8" />
            <path d="M108 236v32M132 236v32" stroke="#fff6da" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {kind === "quality" && (
          <>
            <path d="m96 212 24 30 24-30" stroke="#7a5710" strokeWidth="1.6" />
            <circle cx="160" cy="264" r="15" fill="#ffffff" />
            <path d="m153 264 5 5 9-10" stroke="#7a5710" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {/* neck and head */}
        <path d="M104 164h32v46c-8 12-24 12-32 0Z" fill="#d2ad58" />
        {kind === "engineer" ? (
          <>
            <rect x="80" y="88" width="80" height="96" rx="34" fill={url("skin")} />
            <path d="M120 88h6a34 34 0 0 1 34 34v28a34 34 0 0 1-34 34h-6Z" fill="#b98d35" opacity="0.35" />
          </>
        ) : (
          <>
            <ellipse cx="120" cy="136" rx="42" ry="48" fill={url("skin")} />
            <path d="M120 88c23 0 42 21.5 42 48s-19 48-42 48Z" fill="#b98d35" opacity="0.35" />
          </>
        )}

        {kind === "lead" && (
          <>
            <path d="M77 134c-2-34 18-54 46-54 22 0 40 14 40 40-28 2-52-8-62-24-4 18-12 30-24 38Z" fill="#7a5710" />
            <path d="M101 96c14 18 36 26 62 24" stroke="#e3c676" />
          </>
        )}
        {kind === "designer" && (
          <>
            <path d="M76 130c-2-30 16-50 44-50s46 20 44 50c-30 4-58-6-72-22-2 10-8 18-16 22Z" fill="#7a5710" />
            <circle cx="79" cy="164" r="8" stroke="#c9a047" strokeWidth="2.5" />
          </>
        )}
        {kind === "engineer" && (
          <>
            <path d="M80 122c0-26 16-42 40-42s40 16 40 42c-10-10-22-14-40-14s-30 4-40 14Z" fill="#6f4f0e" />
            <g stroke="#17130b" strokeWidth="2.2">
              <rect x="87" y="125" width="27" height="21" rx="9" fill="#ffffff" fillOpacity="0.35" />
              <rect x="126" y="125" width="27" height="21" rx="9" fill="#ffffff" fillOpacity="0.35" />
              <path d="M114 133c4-3 8-3 12 0" />
            </g>
          </>
        )}
        {kind === "quality" && (
          <>
            <circle cx="142" cy="82" r="20" fill="#8a6618" />
            <path d="M78 136c0-32 18-50 42-50s42 18 42 50c-8-22-20-28-42-28s-34 6-42 28Z" fill="#8a6618" />
            <path d="M75 138c0-72 90-72 90 0" stroke="#17130b" strokeWidth="3" />
            <rect x="69" y="128" width="13" height="28" rx="6.5" fill="#17130b" />
            <rect x="158" y="128" width="13" height="28" rx="6.5" fill="#17130b" />
            <path d="M76 154c2 16 14 22 28 20" stroke="#17130b" strokeWidth="2" strokeLinecap="round" />
            <circle cx="106" cy="174" r="4" fill="#17130b" />
          </>
        )}
      </g>
      <path d="M30 300V128a90 90 0 0 1 180 0v172" stroke="#ffffff" strokeWidth="1.5" />
    </svg>
  );
}
