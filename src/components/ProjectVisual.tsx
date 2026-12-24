import { useId, type CSSProperties, type ReactNode } from "react";
import type { Project } from "@/data/projects";
import { Defs, type Paint, type Scene } from "@/components/projects/scenes/kit";
import { aarohan } from "@/components/projects/scenes/aarohan";
import { bayside } from "@/components/projects/scenes/bayside";
import { bling } from "@/components/projects/scenes/bling";
import { emergent } from "@/components/projects/scenes/emergent";
import { gamers } from "@/components/projects/scenes/gamers";
import { gym } from "@/components/projects/scenes/gym";
import { netwealth } from "@/components/projects/scenes/netwealth";
import { student } from "@/components/projects/scenes/student";
import styles from "@/components/projects/projects.module.css";

const scenes: Record<string, Scene> = {
  "bayside-sports": bayside,
  "gym-website": gym,
  "netwealth-india": netwealth,
  aarohan,
  "student-dashboard": student,
  "gamers-tech-republic": gamers,
  emergentos: emergent,
  blingxbeyond: bling,
};

/* Where each scene's soft gold light falls. */
const light: Record<string, [string, string]> = {
  "bayside-sports": ["14%", "14%"],
  "gym-website": ["88%", "18%"],
  "netwealth-india": ["84%", "16%"],
  aarohan: ["81%", "34%"],
  "student-dashboard": ["18%", "86%"],
  "gamers-tech-republic": ["14%", "20%"],
  emergentos: ["90%", "90%"],
  blingxbeyond: ["50%", "41%"],
};

/** Backdrop for whatever surface holds a `bare` scene, so the two read as one. */
export function backdrop(project: Project): { className: string; style: CSSProperties } {
  const [x, y] = light[project.slug] ?? ["50%", "50%"];
  return { className: styles.backdrop, style: { "--light-x": x, "--light-y": y } as CSSProperties };
}

function Layer({
  depth,
  prefix,
  draw,
}: {
  depth: "back" | "front";
  prefix: string;
  draw: (paint: Paint) => ReactNode;
}) {
  const id = (name: string) => `${prefix}-${depth}-${name}`;
  const paint: Paint = { id, url: (name) => `url(#${id(name)})` };

  return (
    <svg
      data-depth={depth}
      viewBox="0 0 640 440"
      className={styles.layer}
      style={{ fontFamily: "var(--font-body)" }}
      focusable="false"
    >
      <Defs paint={paint} />
      {draw(paint)}
    </svg>
  );
}

/**
 * The drawn product scene for a project, in two depth layers. It is decoration:
 * the text around it says everything it shows.
 */
export function ProjectVisual({
  project,
  bare = false,
  className = "",
}: {
  project: Project;
  /** Drops the frame and backdrop so a card can run the scene edge to edge on its own `backdrop`. */
  bare?: boolean;
  className?: string;
}) {
  const prefix = `scene${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const scene = scenes[project.slug] ?? bling;
  const ground = backdrop(project);

  return (
    <div
      aria-hidden="true"
      className={`${styles.scene} ${bare ? styles.bare : `${styles.framed} ${ground.className}`} ${className}`}
      style={bare ? undefined : ground.style}
    >
      <Layer depth="back" prefix={prefix} draw={scene.back} />
      <Layer depth="front" prefix={prefix} draw={scene.front} />
    </div>
  );
}
