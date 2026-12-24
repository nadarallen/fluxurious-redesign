import { RiseText } from "@/components/effects/RiseText";
import { HeroShell } from "@/components/effects/HeroShell";
import { Hardware3D } from "@/components/three-d/hardware/Hardware3D";
import { ButtonLink } from "@/components/ui";
import styles from "./hero.module.css";

const audiences = [
  "Early-stage founders",
  "Product teams",
  "Service businesses",
  "B2B SaaS",
  "Direct-to-consumer brands",
  "Internal operations",
];

export function Hero() {
  return (
    <HeroShell traces="right">
    <section className={styles.hero}>
      <div className={`${styles.stage} mx-auto max-w-[76rem] px-5 sm:px-8`}>
        <div className={styles.copy}>
          {/* One string. The word joiner stops a line ending at "4-". */}
          <h1 className={`${styles.title} type-hero text-ink`}><RiseText text={"Launch-ready websites and apps in 4-\u2060week sprints"} /></h1>
          <p className="type-lead mt-6 max-w-[44ch] text-muted">
            We design, build, and ship focused web and mobile products with weekly working demos and
            clean code you own from day one.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink href="/projects" variant="secondary">
              See our work
            </ButtonLink>
          </div>
        </div>

        <div className={styles.piece}>
          <div className={styles.glow} aria-hidden="true" />
          <div className="relative h-full w-full">
            <Hardware3D
              eager
              className="relative h-full w-full"
              label="A gold-plated drone hovering over a black circuit board with gold traces, chips and ports"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <div className={styles.audiences}>
          <ul aria-label="Who it is for">
            <li className="font-semibold text-ink">Built for</li>
            {audiences.map((audience) => (
              <li key={audience}>{audience}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
    </HeroShell>
  );
}
