import Image from "next/image";
import type { Project } from "@/lib/projects";
import { SystemDiagram } from "./SystemDiagram";

/**
 * A project's picture on its tinted panel (the work rows from direction B). A screenshot when one exists
 * (public/work/<slug>/, listed in src/lib/projects.ts); otherwise the project's system diagram, drawn from its code.
 */
export function ShotFrame({ project, index = 0, priority = false }: { project: Project; index?: number; priority?: boolean }) {
  const shot = project.shots[index];
  if (!shot) {
    return (
      <div className={`panel panel-sys tint-${project.tint}`}>
        <SystemDiagram project={project} />
      </div>
    );
  }
  return (
    <div className={`panel tint-${project.tint}`}>
      <Image className="shot" src={shot.src} alt={shot.alt} width={1600} height={1000} priority={priority} />
    </div>
  );
}
