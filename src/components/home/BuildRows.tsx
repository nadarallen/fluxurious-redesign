import Link from "next/link";
import styles from "./rows.module.css";

// Small drawings. `data-draw` strokes finish drawing and `data-fill` shapes
// arrive when the row is hovered or focused; touch screens always see them.
function WebsiteDrawing() {
  return (
    <svg viewBox="0 0 280 180" aria-hidden="true">
      <rect className={styles.sheet} x="14" y="12" width="252" height="156" rx="12" />
      <path data-draw pathLength={1} d="M14 40H266" />
      <circle cx="30" cy="26" r="3.5" />
      <circle cx="42" cy="26" r="3.5" />
      <circle cx="54" cy="26" r="3.5" />
      <path data-draw pathLength={1} d="M200 26h16m10 0h16M32 62h92m-92 14h66" />
      <path data-fill className={styles.pale} d="M164 54h84v58h-84z" />
      <path data-draw pathLength={1} d="m164 112 28-30 18 18 14-14 24 26M164 54h84v58h-84z" />
      <rect data-fill className={styles.gold} x="32" y="92" width="58" height="18" rx="9" />
      <path data-draw pathLength={1} d="M32 126h64v26H32zM108 126h64v26h-64zM184 126h64v26h-64z" />
      <path data-fill className={styles.pale} d="M108 126h64v26h-64z" />
    </svg>
  );
}

function MobileDrawing() {
  return (
    <svg viewBox="0 0 280 180" aria-hidden="true">
      <g>
        <rect className={styles.sheet} x="62" y="30" width="78" height="140" rx="14" />
        <path data-draw pathLength={1} d="M76 56h50m-50 14h34M76 90h50v34H76zM76 138h50" />
        <path data-fill className={styles.pale} d="M76 90h50v34H76z" />
      </g>
      <rect className={styles.sheet} x="126" y="8" width="90" height="164" rx="16" />
      <path data-draw pathLength={1} d="M156 20h30M140 40h40m-40 12h62" />
      <rect data-fill className={styles.gold} x="140" y="66" width="62" height="38" rx="8" />
      <path data-draw pathLength={1} d="M140 66h62v38h-62zM152 118h48m-48 16h38M140 150h62" />
      <circle data-fill className={styles.gold} cx="143" cy="118" r="4" />
      <circle data-fill className={styles.gold} cx="143" cy="134" r="4" />
      <circle cx="152" cy="161" r="3.5" />
      <circle cx="171" cy="161" r="3.5" />
      <circle cx="190" cy="161" r="3.5" />
    </svg>
  );
}

function BackendDrawing() {
  return (
    <svg viewBox="0 0 280 180" aria-hidden="true">
      <path data-draw pathLength={1} d="M68 46h40v44h24M68 134h40V90M164 90h30V48h26M194 90v44h26" />
      <rect className={styles.sheet} x="22" y="30" width="46" height="32" rx="8" />
      <rect className={styles.sheet} x="22" y="118" width="46" height="32" rx="8" />
      <path data-draw pathLength={1} d="M34 46h22M34 134h22" />
      <path data-fill className={styles.gold} d="m148 66 22 12v24l-22 12-22-12V78Z" />
      <path data-draw pathLength={1} d="m148 66 22 12v24l-22 12-22-12V78ZM126 78l22 12 22-12M148 90v24" />
      <path className={styles.sheet} d="M220 34v28c0 5 9 9 20 9s20-4 20-9V34" />
      <ellipse className={styles.sheet} cx="240" cy="34" rx="20" ry="9" />
      <path data-draw pathLength={1} d="M220 48c0 5 9 9 20 9s20-4 20-9" />
      <rect className={styles.sheet} x="220" y="116" width="40" height="36" rx="8" />
      <path data-draw pathLength={1} d="m231 134 7 7 12-13" />
    </svg>
  );
}

const rows = [
  {
    title: "Websites",
    description:
      "Fast, accessible marketing sites, storefronts, and web applications built with Next.js and TypeScript.",
    href: "/services#frontend-development",
    cta: "Explore web services",
    Drawing: WebsiteDrawing,
  },
  {
    title: "Mobile apps",
    description:
      "Cross-platform iOS and Android apps with shared business logic, offline-friendly state, and native feel.",
    href: "/services#mobile-apps",
    cta: "Explore mobile services",
    Drawing: MobileDrawing,
  },
  {
    title: "Backend systems",
    description:
      "Reliable APIs, relational data models, authentication, and payment integrations built to last.",
    href: "/services#backend-and-database",
    cta: "Explore backend services",
    Drawing: BackendDrawing,
  },
];

export function BuildRows() {
  return (
    <section className="py-[72px] md:py-32" aria-labelledby="build-title">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <div className="mb-10 grid gap-4 md:mb-14 md:grid-cols-[7fr_5fr] md:items-end md:gap-12">
          <h2 id="build-title" className="type-title text-ink" data-reveal>
            What we build
          </h2>
          <p className="type-lead max-w-[40ch] text-muted" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            Three core disciplines, led by one team from first scope to production launch.
          </p>
        </div>
        <div className="border-t border-line-strong">
          {rows.map(({ title, description, href, cta, Drawing }, index) => (
            <div key={title} data-reveal style={{ "--i": index } as React.CSSProperties}>
              <div className={styles.row}>
                <h3 className={`${styles.name} text-ink`}>{title}</h3>
                <div className={styles.about}>
                  <p className="max-w-[42ch] text-muted">{description}</p>
                  <Link href={href} className={`${styles.link} type-label text-gold`}>
                    {cta}
                  </Link>
                </div>
                <div className={styles.drawing}>
                  <Drawing />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
